"use client";

import { useState, type FormEvent } from "react";
import type { Vehicle } from "@/lib/data";
import { calculateTotalPrice, validationRentalDates } from "@/lib/booking";
import BookingSummary from "./BookingSummary";

type BookingFormProps = {
    vehicle: Vehicle;
};

export default function BookingForm({ vehicle }: BookingFormProps){
    const [isSubmitted, setIsSubmitted] = useState(false)
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    function handleSubmit(event: FormEvent<HTMLFormElement>){
        event.preventDefault();

        const formData = new FormData(event.currentTarget);

        const bookingData = {
            name: formData.get("name"),
            ktp: formData.get("ktp"),
            phone: formData.get("phone"),
            startDate: formData.get("startDate"),
            endDate: formData.get("endDate"),
            pickup: formData.get("pickup"),
            returnLocation: formData.get("returnLocation"),
        };
        const startDate = String(bookingData.startDate);
        const endDate = String(bookingData.endDate);
        const today = new Date().toLocaleDateString("en-CA") //format yy-mm-dd
       
        const error = validationRentalDates(startDate, endDate, today);
        setErrorMessage(error)
        if (error) return;

        const totalPrice = calculateTotalPrice(startDate, endDate, vehicle.price);
        console.log("Data bookig:", {...bookingData, totalPrice})
        setIsSubmitted(true);
    }

    if(isSubmitted){
        return(
            <section className="booking-succes">
                <h2>Formulir berhasil dikirim!</h2>
                <p>Data booking masih berpa simulasi</p>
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
                    <label htmlFor="returnLocation">Lokasi pengembalian</label>
                    <input id="returnLocation" name="returnLocation" type="text"placeholder="Masukkan lokasi pengembalian" required />
                </div>
                
                {errorMessage && <p role="alert">{errorMessage}</p>}
                
                <button type="submit" className="button-primary">
                    Kirim Pemesanan
                </button>
            </form>
        </div>
    );
}
