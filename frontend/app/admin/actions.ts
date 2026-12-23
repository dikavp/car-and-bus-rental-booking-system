"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";

export async function updateBookingStatus(id: string, status: "CONFIRMED" | "REJECTED"){
    await prisma.booking.update({ where: { id }, data: { status }});
    revalidatePath("/admin"); //muat ulang daftar pesanan
}