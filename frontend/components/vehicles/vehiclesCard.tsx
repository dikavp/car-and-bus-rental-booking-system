import { Vehicle } from "@prisma/client";
import Link from "next/link";
import { connection } from "next/server";
import { prisma } from "@/lib/prisma";

export default async function VehicleCard({ vehicle }: { vehicle: Vehicle }) {
    await connection();
    const today = new Date(new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Jakarta" }));
    const limit = new Date(Date.now() - 30 * 60 * 1000);

    const rental = await prisma.carRental.findFirst({
        where: {
            endDate: { gte: today },
            booking: {
                vehicleId: vehicle.id,
                OR: [
                    { status: { in: ["WAITING_CONFIRMATION", "CONFIRMED"] } },
                    { status: "PENDING_PAYMENT", createdAt: { gte: limit } },
                ],
            },
        },
        orderBy: { startDate: "asc" },
    });

    const format = (date: Date) => date.toLocaleDateString("id-ID", { day: "numeric", month: "short", timeZone: "UTC" });

    return (
        <article className="vehicle-card">
            <h3>{vehicle.name}</h3>
            <p className={rental ? "font-bold text-red-700" : "font-bold text-green-700"}>
                {rental ? `Dibooking ${format(rental.startDate)} - ${format(rental.endDate)}` : "Tersedia"}
            </p>
            <p>{vehicle.description}</p>
            <p>Kapasitas: {vehicle.capacity} orang</p>
            <p>Rp{vehicle.price.toLocaleString("id-ID")} / hari</p>
            <Link href={`/kendaraan/${vehicle.id}`}>Lihat detail</Link>
            <Link href={`/booking?vehicleId=${vehicle.id}`}>Pesan sekarang</Link>
        </article>
    );
}