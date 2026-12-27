import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import { PAYMENT_LIMIT_MS } from "./payment";
import { isSnapPaid } from "./midtrans";

export async function cancelExpiredBookings() {
    await connection(); // tunggu sampai ada pengunjung
    const waiting = await prisma.booking.findMany({
    where: { status: "PENDING_PAYMENT", payments: { some: { method: "PAYMENT_GATEWAY" } } },
});
const unknownIds: string[] = [];

for (const { id, bookingCode, totalPrice } of waiting) {
    try {
        if (!(await isSnapPaid(bookingCode, totalPrice))) continue;
        await prisma.$transaction([
            prisma.booking.updateMany({ where: { id, status: "PENDING_PAYMENT" }, data: { status: "CONFIRMED" } }),
            prisma.payment.updateMany({ where: { bookingId: id, method: "PAYMENT_GATEWAY" }, data: { status: "SUCCESS" } }),
        ]);
    } catch {
        unknownIds.push(id); // gagal dicek, jangan dibatalkan
    }
}
    const expired = {
        status: "PENDING_PAYMENT" as const,
        createdAt: { lt: new Date(Date.now() - PAYMENT_LIMIT_MS) },
        id: { notIn: unknownIds },
    };

    await prisma.$transaction([
        prisma.bookingSeat.deleteMany({ where: { booking: expired } }),
        prisma.booking.updateMany({ where: expired, data: { status: "CANCELLED" } }),
    ]);
}