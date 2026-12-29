import { Suspense } from "react";
import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { addVehicle, updatePrice, setAvailable } from "./actions";

export default function VehiclePage() {
    return (
        <main className="page-container">
            <h1>Kelola Kendaraan</h1>
            <Suspense fallback={<p>Memuat...</p>}>
                <VehicleManager />
            </Suspense>
        </main>
    );
}

async function VehicleManager() {
    if (!(await isAdmin())) redirect("/admin/login");
    const vehicles = await prisma.vehicle.findMany({ orderBy: { createdAt: "desc" } });

    return (
        <>
            <form className="booking-form" action={addVehicle}>
                <input name="name" placeholder="Nama kendaraan" required />
                <select name="category">
                    <option value="CAR">Mobil</option>
                    <option value="BUS">Bus</option>
                </select>
                <input name="capacity" type="number" min="1" placeholder="Jumlah kursi" required />
                <input name="price" type="number" min="1" placeholder="Harga (Rp)" required />
                <input name="description" placeholder="Deskripsi dan fasilitas" required />
                <button type="submit">Tambah</button>
            </form>
            <ul>
                {vehicles.map((v) => (
                    <li key={v.id}>
                        {v.name} | {v.category} | {v.capacity} kursi
                        <form action={updatePrice.bind(null, v.id)}>
                            <input name="price" type="number" min="1" defaultValue={v.price} required />
                            <button type="submit">Simpan harga</button>
                        </form>
                        {v.category === "CAR" && (
                            <form action={setAvailable.bind(null, v.id, !v.isAvailable)}>
                                <button type="submit">{v.isAvailable ? "Nonaktifkan" : "Aktifkan"}</button>
                            </form>
                        )}
                    </li>
                ))}
            </ul>
        </>
    );
}