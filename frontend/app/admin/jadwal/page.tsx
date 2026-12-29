import { Suspense } from "react";
import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { addSchedule } from "./actions";

export default function SchedulePage() {
    return (
        <main className="page-container">
            <h1>Kelola Jadwal Bus</h1>
            <Suspense fallback={<p>Memuat...</p>}>
                <ScheduleManager />
            </Suspense>
        </main>
    );
}

async function ScheduleManager() {
    if (!(await isAdmin())) redirect("/admin/login");
    const buses = await prisma.vehicle.findMany({ where: { category: "BUS" } });
    const schedules = await prisma.busSchedule.findMany({
        where: { departureAt: { gte: new Date() } },
        orderBy: { departureAt: "asc" },
    });

    return (
        <>
            <form className="booking-form" action={addSchedule}>
                <select name="vehicleId">
                    {buses.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
                </select>
                <input name="origin" placeholder="Kota asal" required />
                <input name="destination" placeholder="Kota tujuan" required />
                <label>Berangkat (WIB) <input name="departureAt" type="datetime-local" required /></label>
                <label>Tiba (WIB) <input name="arrivalAt" type="datetime-local" required /></label>
                <input name="ticketPrice" type="number" min="1" placeholder="Harga tiket (Rp)" required />
                <button type="submit">Tambah jadwal</button>
            </form>
            <ul>
                {schedules.map((s) => (
                    <li key={s.id}>
                        {s.origin} → {s.destination} | {s.departureAt.toLocaleString("id-ID", { timeZone: "Asia/Jakarta", dateStyle: "medium", timeStyle: "short" })} | Rp{s.ticketPrice.toLocaleString("id-ID")}
                    </li>
                ))}
            </ul>
        </>
    );
}