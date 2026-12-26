import { Suspense } from "react";
import { connection } from "next/server";
import VehicleCard from "@/components/vehicles/vehiclesCard";
import { prisma } from "@/lib/prisma";

export default function LayananPage() {
  return (
    <main>
      <section>
        <h1>Layanan Transportasi</h1>
        <p>Temukan kendaraan yang sesuai dengan perjalanan anda</p>
      </section>

          <Suspense fallback={<p>Memuat kendaraan...</p>}>
            <VehicleList />
          </Suspense>
    </main>
  );
}

async function VehicleList(){
  await connection()
  const vehicles = await prisma.vehicle.findMany({ orderBy: {id: "asc"} });
  return (
    <section className="vehicle-grid">
      {vehicles.map((vehicle) => (
        <VehicleCard key={vehicle.id} vehicle={vehicle} />
      ))}
    </section>
  )
}
