import { Suspense } from "react";
import { connection } from "next/server";
import VehicleCard from "@/components/vehicles/vehiclesCard";
import { prisma } from "@/lib/prisma";

export default function LayananPage() {
    return (
        <main>
            <section>
                <h1>Rental Mobil</h1>
                <p>Temukan mobil yang sesuai dengan perjalanan Anda</p>
            </section>

            <Suspense fallback={<p>Memuat kendaraan...</p>}>
                <VehicleList />
            </Suspense>
        </main>
    );
}

async function VehicleList() {
    await connection();
    const vehicles = await prisma.vehicle.findMany({
        where: { category: "CAR", isAvailable: true },
        orderBy: { id: "asc" },
    });

    return (
        <section className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {vehicles.map((vehicle) => (
                <VehicleCard key={vehicle.id} vehicle={vehicle} />
            ))}
        </section>
    );
}