import { Suspense } from "react";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import SeatPicker from "./SeatPicker";
import { cancelExpiredBookings } from "@/lib/expire";

type SchedulePageProps = {
    params: Promise<{ id: string }>;
};

export default function SchedulePage({ params }: SchedulePageProps) {
    return (
        <main>
            <h1>Pilih Kursi</h1>
            <Suspense fallback={<p>Memuat kursi...</p>}>
                <SeatMap params={params} />
            </Suspense>
        </main>
    );
}

async function SeatMap({ params }: SchedulePageProps) {
    const { id } = await params;
    await cancelExpiredBookings()
    const schedule = await prisma.busSchedule.findUnique({
        where: { id },
        include: { seats: { include: { bookingSeat: { select: { id: true } } } } },
    });
    if (!schedule) notFound();

    const seats = schedule.seats
        .map((seat) => ({ id: seat.id, number: seat.seatNumber, isTaken: seat.bookingSeat !== null }))
        .sort((a, b) => a.number.localeCompare(b.number, "id", { numeric: true }));

    return <SeatPicker scheduleId={schedule.id} seats={seats} price={schedule.ticketPrice} />;
}