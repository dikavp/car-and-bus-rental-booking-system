"use server";

import { randomUUID } from "crypto";
import { calculateTotalPrice, validationRentalDates } from "@/lib/booking";
import { prisma } from "@/lib/prisma";
import { cancelExpiredBookings } from "@/lib/expire";
import { isRateLimited } from "@/lib/rate-limit";
import { verifyCaptcha } from "@/lib/captcha";

type BookingResult =
    | { error: string }
    | { bookingCode: string; totalPrice: number };

export async function createCarBooking(
    vehicleId: string,
    formData: FormData,
): Promise<BookingResult> {
    const field = (name: string) => String(formData.get(name) ?? "").trim();

    const customerName = field("name");
    const customerKtp = field("ktp");
    const customerPhone = field("phone");
    const pickupLocation = field("pickup");
    const destination = field("destination");
    const startDate = field("startDate");
    const endDate = field("endDate");

    if (await isRateLimited("booking", 5, 5 * 60 * 1000)) {
        return { error: "Terlalu banyak percobaan. Coba lagi 5 menit." };
    }
    if (!(await verifyCaptcha(String(formData.get("cf-turnstile-response") ?? "")))) {
        return { error: "Verifikasi CAPTCHA gagal. Coba lagi." };
    }

    if (
        !customerName ||
        !customerPhone ||
        !pickupLocation ||
        !destination ||
        !startDate ||
        !endDate
    ) {
        return { error: "Wajib melengkapi semua data." };
    }

    if (!/^\d{16}$/.test(customerKtp)) {
        return { error: "Nomer ktp tidak valid! harus 16 digit angka" };
    }
    const today = new Date().toLocaleDateString("en-CA", {
        timeZone: "Asia/Jakarta",
    });
    const dateError = validationRentalDates(startDate, endDate, today);
    if (dateError) {
        return { error: dateError };
    }

    const vehicle = await prisma.vehicle.findUnique({ where: { id: vehicleId } });
    if (!vehicle || vehicle.category !== "CAR" || !vehicle.isAvailable) {
        return { error: "Mobil tidak tersedia." };
    }
    await cancelExpiredBookings();
    const conflict = await prisma.booking.findFirst({
        where: {
            vehicleId,
            status: { in: ["PENDING_PAYMENT", "WAITING_CONFIRMATION", "CONFIRMED"] },
            carRental: {
                is: {
                    startDate: { lte: new Date(endDate) },
                    endDate: { gte: new Date(startDate) },
                },
            },
        },
    });
    if (conflict) return { error: "Mobil sudah dipesan tanggal tersebut." };

    const booking = await prisma.booking.create({
        data: {
            bookingCode: `RNT-${randomUUID().slice(0, 8).toUpperCase()}`,
            type: "CAR_RENTAL",
            customerName,
            customerKtp,
            customerPhone,
            customerEmail: field("email") || null,
            totalPrice: calculateTotalPrice(startDate, endDate, vehicle.price),
            vehicleId,
            carRental: {
                create: {
                    startDate: new Date(startDate),
                    endDate: new Date(endDate),
                    pickupLocation,
                    destination,
                },
            },
        },
    });
    return { bookingCode: booking.bookingCode, totalPrice: booking.totalPrice };
}
