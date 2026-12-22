import { notFound } from "next/navigation";
import { Suspense } from "react";
import { vehicles } from "@/lib/data";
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

    const vehicle = vehicles.find((item) => item.id === Number(id))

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
            <Link href={`/booking?vehicleId=${vehicle.id}`}>Pesan sekarang</Link>
        </main>
    );
}