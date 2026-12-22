"use client";

import { useState, type SubmitEvent } from "react";
import { findBooking } from "./actions";

type Booking = Awaited<ReturnType<typeof findBooking>>;

export default function CekBookingPage(){
  const [booking, setBooking] = useState<Booking>(null);
  const [isNotFound, setIsNotFound ] = useState(false)

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = await findBooking( new FormData(event.currentTarget));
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
            <p>status: {booking.status}</p>
          </section>
       )}
    </main>
  )
}