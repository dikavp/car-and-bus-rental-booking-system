import { Suspense } from "react";
import { prisma } from "@/lib/prisma";
import { logout, updateBookingStatus } from "./actions";
import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";


export default function AdminPage(){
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
    if(!(await isAdmin())) redirect("/admin/login");
    const bookings = await prisma.booking.findMany({
        select: {
            id: true,
            bookingCode: true,
            customerName: true,
            status: true,
            totalPrice: true,
            vehicle: { select: { name: true} },
        },
    });

    if(bookings.length === 0) return <p>Belum ada pemesanan.</p>

    return(
        <ul>
            {bookings.map((booking) => (

                <li key={booking.id}>
                    <strong>{booking.bookingCode}</strong> | {booking.customerName} | {" "} {booking.vehicle?.name} | Rp{booking.totalPrice.toLocaleString("id-ID")} | {" "}
                    {booking.status}
                    {booking.status === "PENDING_PAYMENT" && (
                        <form>
                            <button formAction={updateBookingStatus.bind(null, booking.id, "CONFIRMED")}>
                                Konfirmasi
                            </button>
                            <button formAction={updateBookingStatus.bind(null, booking.id, "REJECTED")}>
                                Tolak
                            </button>
                        </form>
                    )}
                </li>
            ))}
        </ul>
    )
}