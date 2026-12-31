import { Suspense } from "react";
import Link from "next/link";
import { connection } from "next/server";
import { prisma } from "@/lib/prisma";
import VehicleCard from "@/components/vehicles/vehiclesCard";

const FAQ = [
  ["Apakah harus login?", "Tidak. Cukup isi form pemesanan."],
  ["Berapa lama batas pembayaran?", "30 menit setelah pesanan dibuat."],
  ["Bagaimana cara cek pesanan?", "Buka Cek Booking, isi kode booking dan nomor WhatsApp."],
];

export default function Home() {
  return (
    <main className="page-container">
      <section className="hero">
        <h1>Sewa mobil dan tiket bus, pesan tanpa login</h1>
        <div className="hero-actions">
          <Link href="/layanan">Rental Sekarang</Link>
          <Link href="/tiket-bus">Cari Tiket Bus</Link>
        </div>
      </section>

      <h2>Pilihan mobil</h2>
      <Suspense fallback={<p>Memuat mobil...</p>}>
        <Catalog />
      </Suspense>

      <h2>Tentang kami</h2>
      <p>RentalKita melayani sewa mobil dan tiket bus reguler secara online.</p>

      <h2>Area layanan</h2>
      <p>Ponorogo, dengan rute bus ke Surabaya dan Malang.</p>

      <h2>Pertanyaan umum</h2>
      {FAQ.map(([question, answer]) => (
        <details key={question}>
          <summary>{question}</summary>
          <p>{answer}</p>
        </details>
      ))}

      <h2>Kontak</h2>
      <p>WhatsApp: <a href="https://wa.me/62895396786444">0895-3967-86444</a></p>
    </main>
  );
}

async function Catalog() {
  await connection();
  const vehicles = await prisma.vehicle.findMany({
    where: { category: "CAR", isAvailable: true },
    take: 3,
  });

  return (
    <div className="vehicle-grid">
      {vehicles.map((vehicle) => <VehicleCard key={vehicle.id} vehicle={vehicle} />)}
    </div>
  );
}