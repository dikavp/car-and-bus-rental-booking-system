import type { Vehicle } from "@prisma/client";

type BookingSummaryProps = {
  vehicle: Vehicle;
};

export default function BookingSummary({vehicle,}: BookingSummaryProps){
  return (
    <section className="booking-summary">
      <span className="eyebrow">
        KENDARAAN PILIHAN
      </span>
      <h2>{vehicle.name}</h2>
      <p>{vehicle.description}</p>
      <div className="summary-divider" />

      <p>Kapasitas</p>
      <strong>{vehicle.capacity} orang</strong>

      <p>Harga sementara</p>
      <strong>
        Rp{vehicle.price.toLocaleString("id-ID")}
      </strong>

    </section>
  );
}