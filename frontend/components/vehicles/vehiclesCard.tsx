import { Vehicle } from "@prisma/client";
import Link from "next/link";

type VehicleCardProps = {
    vehicle: Vehicle;
}

export default function VehicleCard({
    vehicle,
}:VehicleCardProps){
    return(
        <article className="vehicle-card">
            <h3>{vehicle.name}</h3>
            <p>{vehicle.description}</p>
            <p>Kapasitas: {vehicle.capacity} orang</p>
            <p>Rp{vehicle.price.toLocaleString("id-ID")} / hari</p>
            <Link href={`/kendaraan/${vehicle.id}`}>
                Lihat detail
            </Link>
            <Link href={`/booking?vehicleId=${vehicle.id}`}>
                Pesan sekarang
            </Link>
        </article>
    );
}