"use server";

import { randomUUID } from "crypto";
import { mkdir, writeFile } from "fs/promises";
import { prisma } from "@/lib/prisma";
import { cancelExpiredBookings } from "@/lib/expire";
import { createSnapToken } from "@/lib/midtrans";
import { PAYMENT_LIMIT_MS } from "@/lib/payment";

export async function findBooking(formData: FormData) {
    await cancelExpiredBookings()
    const bookingCode = String(formData.get("bookingCode") ?? "").trim().toUpperCase();
    const customerPhone = String(formData.get("phone") ?? "").trim()

    return prisma.booking.findFirst({
        where: {bookingCode, customerPhone },
        select: {
            bookingCode: true,
            status: true,
            totalPrice: true,
            vehicle: { select : {name: true} },
            schedule: { select: { origin: true, destination: true, departureAt: true } },
            bookedSeats: { select: { passengerName: true, seat: { select: { seatNumber: true } } } },
            createdAt: true,
        },
    });
}

const EXTENSIONS: Record<string, string> = {"image/jpeg" : "jpg", "image/png": "png"};
const MAX_PROOF_SIZE = 900 * 1024;

export async function uploadProof(bookingCode: string, phone: string, formData: FormData) {
    await cancelExpiredBookings();
    
    const file = formData.get("proof");

    if(!(file instanceof File) || !EXTENSIONS[file.type] || file.size > MAX_PROOF_SIZE ){
        return "Unggahan gambar JPG atau PNG, maksimal 900 KB.";
    }
    const booking = await prisma.booking.findFirst({
        where: { bookingCode, customerPhone: phone, status: "PENDING_PAYMENT" },
    });
    if(!booking) return "Pesanan tidak bisa dibayar.";

    const fileName = `${randomUUID()}.${EXTENSIONS[file.type]}`;
    await mkdir("private-uploads", { recursive: true });
    await writeFile(`private-uploads/${fileName}`, Buffer.from(await file.arrayBuffer()));

    await prisma.booking.update({
        where: { id: booking.id },
        data: {
            status: "WAITING_CONFIRMATION",
            payments:{
                create: { amount: booking.totalPrice, method: "BANK_TRANSFER", proofUrl: fileName },
            },
        },
    });
    return null;
}

export async function payOnline(bookingCode: string, phone: string) {
    await cancelExpiredBookings();
    const booking = await prisma.booking.findFirst({
        where: { bookingCode, customerPhone: phone, status: "PENDING_PAYMENT" },
        include: { payments: { where: { method: "PAYMENT_GATEWAY" } } },
    });
    if (!booking) return null;

    let url = booking.payments[0]?.paymentUrl;
    if (!url) {
        const msLeft = booking.createdAt.getTime() + PAYMENT_LIMIT_MS - Date.now();
        url = await createSnapToken(
            bookingCode,
            booking.totalPrice,
            { first_name: booking.customerName, phone, email: booking.customerEmail ?? undefined },
            Math.max(1, Math.floor(msLeft / 60000)),
        );
        await prisma.payment.create({
            data: { bookingId: booking.id, amount: booking.totalPrice, method: "PAYMENT_GATEWAY", paymentUrl: url },
        });
    }
    return url.split("/").pop() ?? null; // token Snap
}


export async function syncPayments() {
    await cancelExpiredBookings(); // sekaligus mengecek yang sudah dibayar
}