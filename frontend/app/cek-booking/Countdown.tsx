"use client";

import { useEffect, useState } from "react";
import { PAYMENT_LIMIT_MS } from "@/lib/payment";

export default function Countdown({ createdAt }: { createdAt: Date }) {
    const deadline = createdAt.getTime() + PAYMENT_LIMIT_MS;
    const [now, setNow] = useState(() => Date.now());

    useEffect(() => {
        const timer = setInterval(() => setNow(Date.now()), 1000);
        return () => clearInterval(timer);
    }, []);

    const secondsLeft = Math.max(0, Math.floor((deadline - now) / 1000));
    if (secondsLeft === 0) return <p role="alert">Waktu pembayaran habis.</p>

    const minutes = Math.floor(secondsLeft / 60);
    const seconds = String(secondsLeft % 60).padStart(2, "0");

    return <p>Bayar dalam <strong>{minutes}:{seconds}</strong></p>
}