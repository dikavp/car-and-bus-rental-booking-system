"use server";

import { randomUUID } from "crypto";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { isRateLimited } from "@/lib/rate-limit";
import { error } from "console";

type TicketResult = { error: string } | { bookingCode: string; totalPrice: number };

export async function createTicketBooking(scheduleId: string, seatIds: string[], formData: FormData): Promise<TicketResult> {
    if (await isRateLimited("booking", 5, 5 * 60 * 1000)) {
        return { error: "Terlalu banyak percobaan. Coba lagi 5 menit." };
    }

    const field = (name: string) => String(formData.get(name) ?? "").trim();
    const customerName = field("name");
    const customerKtp = field("ktp");
    const customerPhone = field("phone");
    const passengers = seatIds.map((seatId) => ({ seatId, passengerName: field(`passenger-${seatId}`) }));

    if (seatIds.length < 1 || seatIds.length > 4) return { error: "Pilih 1 sampai 4 kursi." };
    if (!customerName || !customerPhone || passengers.some((p) => !p.passengerName)) {
        return { error: "Lengkapi semua data." };
    }
    if (!/^\d{16}$/.test(customerKtp)) return { error: "Nomor KTP harus 16 angka." };

    const schedule = await prisma.busSchedule.findUnique({
        where: { id: scheduleId },
        include: { seats: { where: { id: { in: seatIds } } } },
    });
    if (!schedule || schedule.departureAt < new Date()) return { error: "Jadwal tidak tersedia." };
    if (schedule.seats.length !== seatIds.length) return { error: "Kursi tidak valid." };

    try {
        const booking = await prisma.booking.create({
            data: {
                bookingCode: `BUS-${randomUUID().slice(0, 8).toUpperCase()}`,
                type: "BUS_TICKET",
                customerName,
                customerKtp,
                customerPhone,
                totalPrice: schedule.ticketPrice * seatIds.length,
                vehicleId: schedule.vehicleId,
                scheduleId,
                bookedSeats: { create: passengers },
            },
        });
        return { bookingCode: booking.bookingCode, totalPrice: booking.totalPrice };
    } catch (error) {
        if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
            return { error: "Kursi baru saja diambil orang lain. Muat ulang halaman." };
        }
        throw error;
    }
}