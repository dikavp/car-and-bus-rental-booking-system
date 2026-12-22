"use client";

import { useState, type SubmitEvent } from "react";
import type { Vehicle } from "@prisma/client";
import { createCarBooking } from "@/app/booking/actions";
import BookingSummary from "./BookingSummary";

type BookingFormProps = {
    vehicle: Vehicle;
};

export default function BookingForm({ vehicle }: BookingFormProps){
    const [bookingCode, setBookingCode] = useState<string | null>(null);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const [isSending, setIsSending] = useState(false)
    async function handleSubmit(event: SubmitEvent<HTMLFormElement>){
        event.preventDefault();
        const formData = new FormData(event.currentTarget);

        setIsSending(true);
        const result = await createCarBooking(vehicle.id, formData);
        setIsSending(false);

        if ( "error" in result){
            setErrorMessage(result.error);
            return;
        }
        setBookingCode(result.bookingCode);
    }

    if(bookingCode){
        return(
            <section className="booking-succes">
                <h2>Formulir berhasil dikirim!</h2>
                <p>Data booking masih berupa simulasi</p>
            </section>
        );
    }

    return(
        <div className="booking-layout">
            <BookingSummary vehicle={vehicle } />

            <form className="booking-form" onSubmit={handleSubmit}>
                <h2>Informasi pemesanan</h2>

                <div className="form-group">
                    <label htmlFor="name">Nama lengkap</label>
                    <input id="name" name="name" type="text" placeholder="Masukkan nama lengkap" required />
                </div>

                <div className="form-group">
                    <label htmlFor="ktp">Nomor ktp</label>
                    <input id="ktp" name="ktp" type="text" inputMode="numeric" pattern="[0-9]{16}" maxLength={16} placeholder="16 nomor KTP" required />
                </div>

                <div className="form-grid">
                    <div className="form-group">
                        <label htmlFor="phone">Nomor WhatsApp</label>
                        <input id="phone" name="phone" type="tel" placeholder="08xxxxxxxxxx" required />
                    </div>
                </div>

                <div className="form-group">
                    <label htmlFor="email">Email (opsional)</label>
                    <input id="email" name="email" type="email" placeholder="email@example.com" />
                </div>

                <h2>Informasi Rental</h2>

                <div className="form-grid">
                    <div className="form-group">
                        <label htmlFor="startDate">Tanggal mulai</label>
                        <input id="startDate" name="startDate" type="date" required />
                    </div>
                    
                    <div className="form-group">
                        <label htmlFor="endDate">Tanggal selesai</label>
                        <input id="endDate" name="endDate" type="date" required />
                    </div>
                </div>

                <div className="form-group">
                    <label htmlFor="pickup">Lokasi penjemputan</label>
                    <input id="pickup" name="pickup" type="text"placeholder="Masukkan lokasi penjemputan" required />
                </div>

                <div className="form-group">
                    <label htmlFor="destination">Tujuan perjalanan</label>
                    <input id="destination" name="destination" type="text"placeholder="Masukkan tujuan perjalanan" required />
                </div>
                
                {errorMessage && <p role="alert">{errorMessage}</p>}

                <button type="submit" className="button-primary" disabled={isSending}>
                    {isSending ? "Mengirim..." : "Kirim Pemesanan"}
                </button>
            </form>
        </div>
    );
}
