import { Suspense } from "react";
import { prisma } from "@/lib/prisma";
import { logout, updateBookingStatus, boardPassenger } from "./actions";
import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import { STATUS_LABELS } from "@/lib/status";

function waLink(phone: string, message: string) {
    const number = phone.replace(/\D/g, "").replace(/^0/, "62");
    return `https:wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export default function AdminPage() {
    return (
        <main className="page-container">
            <h1>Daftar Pesanan</h1>
            <form action={logout}>
                <button type="submit">Logout</button>
            </form>
            <Suspense fallback={<p>Memuat pesanan...</p>}>
                <BookingList />
            </Suspense>
        </main>
    )
}

async function BookingList() {
    if (!(await isAdmin())) redirect("/admin/login");
    const bookings = await prisma.booking.findMany({
        select: {
            id: true,
            bookingCode: true,
            customerName: true,
            customerPhone: true,
            status: true,
            totalPrice: true,
            vehicle: { select: { name: true } },
            payments: { select: { proofUrl: true } },
            bookedSeats: {
                select: { id: true, passengerName: true, boardedAt: true, seat: { select: { seatNumber: true } } },
            },
        },
    });

    if (bookings.length === 0) return <p>Belum ada pemesanan.</p>

    return (
        <ul>
            {bookings.map((booking) => (

                <li key={booking.id}>
                    <strong>{booking.bookingCode}</strong> | {booking.customerName} | {" "} {booking.vehicle?.name} | Rp{booking.totalPrice.toLocaleString("id-ID")} | {" "}
                    {STATUS_LABELS[booking.status]}
                    {" "}
                    <a href={waLink(booking.customerPhone, `Halo ${booking.customerName}, pesanan ${booking.bookingCode} berstatus: ${STATUS_LABELS[booking.status]}. Total Rp${booking.totalPrice.toLocaleString("id-ID")}.`,)} target="_blank" rel="noopener noreferrer">
                        Kirim WhatsApp
                    </a>
                    {booking.payments.map(({ proofUrl }) => (
                        <span key={proofUrl}>
                            <button type="button" popoverTarget={`proof-${proofUrl}`}>
                                Lihat bukti
                            </button>
                            <div id={`proof-${proofUrl}`} popover="auto" className="proof-modal">
                                <img src={`/admin/proof/${proofUrl}`} alt="Bukti transfer" loading="lazy" />
                                <button type="button" popoverTarget={`proof-${proofUrl}`} popoverTargetAction="hide">
                                    Tutup
                                </button>
                            </div>
                        </span>
                    ))}

                    {booking.status === "WAITING_CONFIRMATION" && (
                        <form>
                            <button formAction={updateBookingStatus.bind(null, booking.id, "CONFIRMED")}>
                                Konfirmasi
                            </button>
                            <button formAction={updateBookingStatus.bind(null, booking.id, "REJECTED")}>
                                Tolak
                            </button>
                        </form>
                    )}
                    {booking.status === "CONFIRMED" && booking.bookedSeats.map((passenger) => (
                        <form key={passenger.id} className="ml-4">
                            Kursi {passenger.seat.seatNumber}: {passenger.passengerName}{" "}
                            {passenger.boardedAt ? (
                                <strong>Sudah naik</strong>
                            ) : (
                                <button formAction={boardPassenger.bind(null, passenger.id)}>Tandai naik</button>
                            )}
                        </form>
                    ))}
                </li>
            ))}
        </ul>
    )
}