import { notFound } from "next/navigation";
import { Suspense } from "react";
import { prisma } from "@/lib/prisma";
import Link from "next/link";

type VehicleDetailProps = {
    params: Promise<{ id:string }>;
};

export default function VehicleDetailPage({ params }:VehicleDetailProps){
    return(
        <main>
            <Suspense fallback={<p>Memuat kendaraan...</p>}>
                <VehicleDetail params={params} />
            </Suspense>
        </main>
    )
}

async function VehicleDetail({ params }: VehicleDetailProps){
    const { id } = await params;

   const vehicle = await prisma.vehicle.findUnique({ where: { id } });

    if(!vehicle){
        notFound();
    }

    return(
        <main>
            <h3>{vehicle.name}</h3>
            <p>{vehicle.description}</p>
            <p>{vehicle.category}</p>
            <p>Kapasitas: {vehicle.capacity} orang</p>
            <p>Rp{vehicle.price.toLocaleString("id-ID")} / hari</p>
            {vehicle.category === "CAR" && (
                <Link href={`/booking?vehicleId=${vehicle.id}`}>Pesan sekarang</Link>
            )}
        </main>
    );
}