"use server";

import { revalidatePath } from "next/cache";
import { isAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function addSchedule(formData: FormData) {
    if (!(await isAdmin())) throw new Error("Tidak diizinkan.");

    const field = (name: string) => String(formData.get(name) ?? "").trim();
    const vehicleId = field("vehicleId");
    const origin = field("origin");
    const destination = field("destination");
    const departureAt = new Date(`${field("departureAt")}:00+07:00`);
    const arrivalAt = new Date(`${field("arrivalAt")}:00+07:00`);
    const ticketPrice = Number(field("ticketPrice"));

    if (!origin || !destination || !Number.isInteger(ticketPrice) || ticketPrice < 1) return;
    if (!(departureAt > new Date()) || !(arrivalAt > departureAt)) return;

    const bus = await prisma.vehicle.findUnique({ where: { id: vehicleId } });
    if (!bus || bus.category !== "BUS") return;

    const clash = await prisma.busSchedule.findFirst({
        where: { vehicleId, departureAt: { lt: arrivalAt }, arrivalAt: { gt: departureAt } },
    });
    if (clash) return;

    const seats = Array.from({ length: bus.capacity }, (_, i) => ({
        seatNumber: `${Math.floor(i / 4) + 1}${"ABCD"[i % 4]}`,
    }));
    await prisma.busSchedule.create({
        data: { vehicleId, origin, destination, departureAt, arrivalAt, ticketPrice, seats: { create: seats } },
    });
    revalidatePath("/", "layout");
}