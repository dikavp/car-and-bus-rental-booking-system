"use server";

import { revalidatePath } from "next/cache";
import { isAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function addVehicle(formData: FormData) {
    if (!(await isAdmin())) throw new Error("Tidak diizinkan.");

    const field = (name: string) => String(formData.get(name) ?? "").trim();
    const name = field("name");
    const description = field("description");
    const category = field("category");
    const capacity = Number(field("capacity"));
    const price = Number(field("price"));

    if (!name || !description || (category !== "CAR" && category !== "BUS")) return;
    if (!Number.isInteger(capacity) || capacity < 1) return;
    if (!Number.isInteger(price) || price < 1) return;

    await prisma.vehicle.create({ data: { name, description, category, capacity, price } });
    revalidatePath("/", "layout");
}

export async function updatePrice(id: string, formData: FormData) {
    if (!(await isAdmin())) throw new Error("Tidak diizinkan.");
    const price = Number(formData.get("price"));
    if (!Number.isInteger(price) || price < 1) return;
    await prisma.vehicle.update({ where: { id }, data: { price } });
    revalidatePath("/", "layout");
}

export async function setAvailable(id: string, isAvailable: boolean) {
    if (!(await isAdmin())) throw new Error("Tidak diizinkan.");
    await prisma.vehicle.update({ where: { id }, data: { isAvailable } });
    revalidatePath("/", "layout");
}