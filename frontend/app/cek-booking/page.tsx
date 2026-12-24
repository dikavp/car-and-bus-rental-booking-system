"use client";

import { useState, type SubmitEvent } from "react";
import { findBooking } from "./actions";
import UploadProof from "./UploadProof";
import { STATUS_LABELS } from "@/lib/status";

type Booking = Awaited<ReturnType<typeof findBooking>>;

export default function CekBookingPage(){
  const [booking, setBooking] = useState<Booking>(null);
  const [isNotFound, setIsNotFound ] = useState(false)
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
        <input name="bookingCode" placeholder="Kode booking (RNT-...)" required />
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
            {booking.status === "PENDING_PAYMENT" && (
              <UploadProof key={booking.bookingCode} bookingCode={booking.bookingCode} phone={phone} />
            )}
          </section>
       )}
    </main>
  )
}