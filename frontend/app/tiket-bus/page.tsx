import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { prisma } from "@/lib/prisma";

type SearchProps = {
    searchParams: Promise<{ rute?: string; tanggal?: string }>;
};

export default function TiketBusPage({ searchParams }: SearchProps) {
    return (
        <main>
            <h1>Tiket Bus</h1>

            <form className="my-4">
                <Suspense fallback={<p>Memuat rute...</p>}>
                    <RouteSelect />
                </Suspense>
                <input name="tanggal" type="date" required />
                <button type="submit">Cari jadwal</button>
            </form>

            <Suspense fallback={<p>Mencari...</p>}>
                <ScheduleList searchParams={searchParams} />
            </Suspense>
        </main>
    );
}

async function RouteSelect() {
    await connection();
    const routes = await prisma.busSchedule.findMany({
        distinct: ["origin", "destination"],
        select: { origin: true, destination: true },
    });

    return (
        <select name="rute" required>
            {routes.map(({ origin, destination }) => (
                <option key={`${origin}|${destination}`} value={`${origin}|${destination}`}>
                    {origin} → {destination}
                </option>
            ))}
        </select>
    );
}

async function ScheduleList({ searchParams }: SearchProps) {
    await connection();
    const { rute, tanggal } = await searchParams;
    if (!rute || !tanggal) return null;

    const [origin, destination] = rute.split("|");
    const start = new Date(`${tanggal}T00:00:00+07:00`);
    const end = new Date(`${tanggal}T23:59:59+07:00`);
    if (!origin || !destination || Number.isNaN(start.getTime())) return <p>Pencarian tidak valid.</p>;

    const now = new Date();
    const from = start > now ? start : now;
    const schedules = await prisma.busSchedule.findMany({
        where: { origin, destination, departureAt: { gte: from, lte: end } },
        include: { _count: { select: { seats: { where: { bookingSeat: null } } } } },
        orderBy: { departureAt: "asc" },
    });

    if (schedules.length === 0) return <p>Tidak ada keberangkatan.</p>;

    return schedules.map((schedule) => (
        <article key={schedule.id} className="rounded-lg border border-gray-200 p-4">
            <h2>{schedule.origin} → {schedule.destination}</h2>
            <p>Berangkat: {schedule.departureAt.toLocaleTimeString("id-ID", { timeZone: "Asia/Jakarta", timeStyle: "short" })} WIB</p>
            <p>Rp{schedule.ticketPrice.toLocaleString("id-ID")} | Sisa {schedule._count.seats} kursi</p>
            <Link href={`/tiket-bus/${schedule.id}`}>Pilih kursi</Link>
        </article>
    ));
}