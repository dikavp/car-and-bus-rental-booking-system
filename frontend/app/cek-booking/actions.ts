"use server";

import { prisma } from "@/lib/prisma";

export async function findBooking(formData: FormData) {
    const bookingCode = String(formData.get("bookingCode") ?? "").trim().toUpperCase();
    const customerPhone = String(formData.get("phone") ?? "").trim()

    return prisma.booking.findFirst({
        where: {bookingCode, customerPhone },
        select: {
            bookingCode: true,
            status: true,
            totalPrice: true,
            vehicle: { select : {name: true} },
        },
    });
}