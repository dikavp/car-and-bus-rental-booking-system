import { Suspense } from "react";
import { notFound } from "next/navigation";
import { vehicles } from "@/lib/data";
import BookingForm from "@/components/booking/BookingForm";

type BookingPageProps = {
    searchParams: Promise<{ vehicleId?: string; }>;
};

export default function BookingPage({ searchParams }: BookingPageProps) {
    return (
        <main className="page-container">
            <section className="page-heading">
                <span className="eyebrow">PEMESANAN</span>
                <h1>Booking Mobil</h1>
                <p>
                    lengkapi infomasi untuk melakukan rental mobil.
                </p>
            </section>

            <Suspense fallback={<p>Memuat form...</p>}>
                <BookingContent searchParams={searchParams}/>
            </Suspense>
        </main>
    );
}

async function BookingContent({ searchParams }: BookingPageProps){
    const { vehicleId } = await searchParams;
    const vehicle = vehicles.find((item) => item.id === Number(vehicleId));

    if(!vehicle || vehicle.category !== "mobil"){
        notFound();
    }
    return <BookingForm vehicle={vehicle} />;
}