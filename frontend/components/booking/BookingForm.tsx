"use client";

import { useState, type SubmitEvent } from "react";
import type { Vehicle } from "@prisma/client";
import { createCarBooking } from "@/app/booking/actions";
import BookingSummary from "./BookingSummary";
import PaymentStep from "@/components/payment/PaymentStep";
import Turnstile from "../Turnstile";

type BookingFormProps = {
    vehicle: Vehicle;
};

export default function BookingForm({ vehicle }: BookingFormProps) {
    const [bookingCode, setBookingCode] = useState<string | null>(null);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const [captchaKey, setCapcthaKey] = useState(0);
    const [captchaReady, setCaptchaReady] = useState(false);
    const [isSending, setIsSending] = useState(false)
    const [phone, setPhone] = useState("");
    const [totalPrice, setTotalPrice] = useState(0);

    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);

        setIsSending(true);
        const result = await createCarBooking(vehicle.id, formData);
        setIsSending(false);

        if ("error" in result) {
            setErrorMessage(result.error);
            setCapcthaKey((k) => k + 1);
            setCaptchaReady(false);
            return;
        }
        setTotalPrice(result.totalPrice);
        setBookingCode(result.bookingCode);
        setPhone(String(formData.get("phone")).trim());
    }

    if (bookingCode) return <PaymentStep bookingCode={bookingCode} phone={phone} totalPrice={totalPrice} />;

    return (
        <div className="booking-layout">
            <BookingSummary vehicle={vehicle} />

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
                    <input id="pickup" name="pickup" type="text" placeholder="Masukkan lokasi penjemputan" required />
                </div>

                <div className="form-group">
                    <label htmlFor="destination">Tujuan perjalanan</label>
                    <input id="destination" name="destination" type="text" placeholder="Masukkan tujuan perjalanan" required />
                </div>

                {errorMessage && <p role="alert">{errorMessage}</p>}

                <Turnstile key={captchaKey} onReady={setCaptchaReady} />

                <button type="submit" className="button-primary" disabled={isSending || !captchaReady}>
                    {isSending ? "Mengirim..." : "Kirim Pemesanan"}
                </button>
            </form>
        </div>
    );
}
