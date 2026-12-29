"use client";

import { useState } from "react";
import { createTicketBooking } from "./actions";
import PaymentStep from "@/components/payment/PaymentStep";
import Turnstile from "@/components/Turnstile";


type Seat = { id: string; number: string; isTaken: boolean };

const MAX_SEATS = 4;
const COLUMNS: Record<string, string> = { A: "col-start-1", B: "col-start-2", C: "col-start-4", D: "col-start-5" };

export default function SeatPicker({ scheduleId, seats, price }: { scheduleId: string; seats: Seat[]; price: number }) {
    const [message, setMessage] = useState("");
    const [bookingCode, setBookingCode] = useState("");
    const [isSending, setIsSending] = useState(false);
    const [selected, setSelected] = useState<Seat[]>([]);
    const [phone, setPhone] = useState("");
    const [totalPrice, setTotalPrice] = useState(0);
    const [captchaKey, setCaptchaKey] = useState(0);
    const [captchaReady, setCaptchaReady] = useState(false);

    function toggleSeat(seat: Seat) {
        if (selected.some((item) => item.id === seat.id)) {
            setSelected(selected.filter((item) => item.id !== seat.id));
        } else if (selected.length < MAX_SEATS) {
            setSelected([...selected, seat]);
        }
    }

    async function book(formData: FormData) {
        setIsSending(true);
        const result = await createTicketBooking(scheduleId, selected.map((seat) => seat.id), formData);
        setIsSending(false);

        if ("error" in result) {
            setMessage(result.error);
            setCaptchaKey((k) => k + 1);
            setCaptchaReady(false);
        } else {
            setBookingCode(result.bookingCode);
            setTotalPrice(result.totalPrice);
        }
        setPhone(String(formData.get("phone")).trim());
    }
    if (bookingCode) return <PaymentStep bookingCode={bookingCode} phone={phone} totalPrice={totalPrice} />;
    return (
        <>
            <div className="my-4 grid w-fit grid-cols-[3rem_3rem_1.5rem_3rem_3rem] gap-2">
                {seats.map((seat) => {
                    const isSelected = selected.some((item) => item.id === seat.id);
                    const color = seat.isTaken ? "bg-gray-300" : isSelected ? "bg-blue-600 text-white" : "bg-white";

                    return (
                        <button
                            key={seat.id}
                            type="button"
                            disabled={seat.isTaken}
                            onClick={() => toggleSeat(seat)}
                            className={`!m-0 rounded border !px-0 py-2 ${COLUMNS[seat.number.slice(-1)]} ${color}`}
                        >
                            {seat.number}
                        </button>
                    );
                })}
            </div>

            <p>Kursi: {selected.map((seat) => seat.number).join(", ") || "-"}</p>
            <p>Total: Rp{(selected.length * price).toLocaleString("id-ID")}</p>
            {selected.length > 0 && (
                <form
                    className="booking-form"
                    onSubmit={(event) => {
                        event.preventDefault();
                        book(new FormData(event.currentTarget));
                    }}
                >
                    {selected.map((seat) => (
                        <input key={seat.id} name={`passenger-${seat.id}`} placeholder={`Nama penumpang kursi ${seat.number}`} required />
                    ))}
                    <input name="name" placeholder="Nama pemesan" required />
                    <input name="ktp" inputMode="numeric" pattern="[0-9]{16}" maxLength={16} placeholder="Nomor KTP pemesan" required />
                    <input name="phone" type="tel" placeholder="Nomor WhatsApp aktif" required />
                    {message && <p role="alert">{message}</p>}
                    <Turnstile key={captchaKey} onReady={(ready) => setCaptchaReady(ready)} />
                    <button type="submit" disabled={isSending || !captchaReady}>Pesan tiket</button>
                </form>
            )}
        </>
    );
}
