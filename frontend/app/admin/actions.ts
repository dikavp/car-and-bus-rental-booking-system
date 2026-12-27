"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { isAdmin,SESSION_COOKIE } from "@/lib/auth";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function logout() {
    const cookieStore = await cookies();
    cookieStore.delete(SESSION_COOKIE);
    redirect("/admin/login");
}

export async function updateBookingStatus(id: string, status: "CONFIRMED" | "REJECTED"){
    if(!(await isAdmin())) throw new Error("Tidak diizinkan.");
    await prisma.booking.update({
        where: { id, status: "WAITING_CONFIRMATION" }, // hanya sekali
        data: {
            status,
            payments: { updateMany: { where: {}, data: { status: status === "CONFIRMED" ? "SUCCESS" : "FAILED" } } },
            bookedSeats: status === "REJECTED" ? { deleteMany: {} } : undefined,
        },
    });
    revalidatePath("/admin"); //muat ulang daftar pesanan
}

export async function boardPassenger(bookingSeatId: string) {
    if (!(await isAdmin())) throw new Error("Tidak diizinkan.");

    await prisma.bookingSeat.update({
        where: { id: bookingSeatId, booking: { status: "CONFIRMED" } },
        data: { boardedAt: new Date() },
    });
    revalidatePath("/admin");
}