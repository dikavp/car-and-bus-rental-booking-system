import { Suspense } from "react";
import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export default function DashboardPage() {
    return (
        <main className="page-container">
            <h1>Dashboard</h1>
            <Suspense fallback={<p>Memuat...</p>}>
                <Summary />
            </Suspense>
        </main>
    );
}

async function Summary() {
    if (!(await isAdmin())) redirect("/admin/login");

    const [total, waiting, revenue] = await Promise.all([
        prisma.booking.count(),
        prisma.booking.count({ where: { status: "WAITING_CONFIRMATION" } }),
        prisma.booking.aggregate({
            where: { status: { in: ["CONFIRMED", "COMPLETED"] } },
            _sum: { totalPrice: true },
        }),
    ]);

    return (
        <ul>
            <li>Total pesanan: {total}</li>
            <li>Menunggu konfirmasi: {waiting}</li>
            <li>Pendapatan: Rp{(revenue._sum.totalPrice ?? 0).toLocaleString("id-ID")}</li>
        </ul>
    );
}