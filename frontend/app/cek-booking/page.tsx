"use client";

import { useState, type SubmitEvent } from "react";
import { findBooking } from "./actions";
import UploadProof from "./UploadProof";
import { STATUS_LABELS } from "@/lib/status";
import Countdown from "./Countdown";

type Booking = Awaited<ReturnType<typeof findBooking>>;

export default function CekBookingPage() {
  const [booking, setBooking] = useState<Booking>(null);
  const [isNotFound, setIsNotFound] = useState(false)
  const [phone, setPhone] = useState("");

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    setPhone(String(formData.get("phone")).trim());
    const result = await findBooking(formData);
    setBooking(result)
    setIsNotFound(!result)
  }
  return (
    <main className="page-container">
      <h1>Cek booking</h1>

      <form className="booking-form" onSubmit={handleSubmit}>
        <input name="bookingCode" placeholder="Kode booking (RNT-... ATAU BUS-...)" required />
        <input name="phone" type="tel" placeholder="Nomor WhatsApp" required />
        <button type="submit" className="button-primary">Cek</button>
      </form>

      {isNotFound && <p role="alert">Booking tidak ditemukan</p>}

      {booking && (
        <section>
          <h2>{booking.bookingCode}</h2>
          <p>Kendaraan: {booking.vehicle?.name}</p>
          <p>Total: Rp{booking.totalPrice.toLocaleString("id-ID")}</p>
          <p>Status: {STATUS_LABELS[booking.status]}</p>
          {booking.schedule && booking.status === "CONFIRMED" && (
            <div className="my-4 rounded-lg border-2 border-dashed border-blue-600 p-4">
              <h3>E-Tiket</h3>
              <p>{booking.schedule.origin} → {booking.schedule.destination}</p>
              <p>
                {booking.schedule.departureAt.toLocaleString("id-ID", {
                  timeZone: "Asia/Jakarta",
                  dateStyle: "full",
                  timeStyle: "short",
                })} WIB
              </p>
              {booking.bookedSeats.map(({ passengerName, seat }) => (
                <p key={seat.seatNumber}>
                  Kursi <strong>{seat.seatNumber}</strong>: {passengerName}
                </p>
              ))}
            </div>
          )}

          {booking.status === "PENDING_PAYMENT" && (
            <div key={booking.bookingCode}>
              <Countdown createdAt={booking.createdAt} />
              <UploadProof bookingCode={booking.bookingCode} phone={phone} />
            </div>
          )}
        </section>
      )}
    </main>
  )
}