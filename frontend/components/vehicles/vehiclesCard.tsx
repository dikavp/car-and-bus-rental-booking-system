import type { Vehicle } from "@/lib/data";
import Link from "next/link";

type VehicleCardProps = {
    vehicle: Vehicle;
}

export default function VehicleCard({
    vehicle,
}:VehicleCardProps){
    return(
        <article>
            <h3>{vehicle.name}</h3>
            <p>{vehicle.description}</p>
            <p>Kapasitas: {vehicle.capacity} orang</p>
            <p>Rp{vehicle.price.toLocaleString("id-ID")} / hari</p>
            <Link href={`/kendaraan/${vehicle.id}`}>
                Lihat detail
            </Link>
        </article>
    );
}