"use client";

import { useState } from "react";
import { payOnline, syncPayments } from "@/app/cek-booking/actions";
import Countdown from "@/app/cek-booking/Countdown";
import UploadProof from "@/app/cek-booking/UploadProof";
import Script from "next/script";


declare global {
    interface Window { snap?: { pay: (token: string, options?: { onSuccess: () => void }) => void, } }
}

type PaymentStepProps = {
    bookingCode: string;
    phone: string;
    totalPrice: number;
};

export default function PaymentStep({ bookingCode, phone, totalPrice }: PaymentStepProps) {
    const [createdAt] = useState(() => new Date());

    async function handlePayOnline() {
        const token = await payOnline(bookingCode, phone);
        if (token) {
            window.snap?.pay(token, {
                onSuccess: async () => {
                    await syncPayments();
                    alert(`Pembayaran berhasil. Simpan kode booking: ${bookingCode}`);
                    window.location.href = "/cek-booking";
                },
            });
        }
    }

    return (
        <section className="mx-auto my-6 max-w-md rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
            <Script src="https://app.sandbox.midtrans.com/snap/snap.js" data-client-key={process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY} />
            <h2>Selesaikan Pembayaran</h2>
            <p>Kode booking: <strong>{bookingCode}</strong></p>
            <a href={`https://wa.me/?text=${encodeURIComponent(`Kode booking saya: ${bookingCode}`)}`} target="_blank">
                Simpan kode ke WhatsApp
            </a>
            <p className="my-4 text-2xl font-bold text-blue-700">Rp{totalPrice.toLocaleString("id-ID")}</p>
            <Countdown createdAt={createdAt} />
            <button type="button" className="button-primary" onClick={handlePayOnline}>
                Bayar online
            </button>
            <p className="my-4">Atau transfer ke Bank ABC 000-000-000 (contoh), lalu unggah bukti.</p>
            <UploadProof bookingCode={bookingCode} phone={phone} />
        </section>
    );
}