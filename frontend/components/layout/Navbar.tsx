import Link from "next/link";

const services = [
    { label: "Mobil", href: "/layanan" },
    { label: "Bus", href: "/tiket-bus" },
];

const navLinks = [
    { label: "Cek Booking", href: "/cek-booking" },
    { label: "Tentang", href: "/tentang" },
];

export default function Navbar() {
    return (
        <nav className="flex flex-col items-center gap-3 border-b border-gray-200 bg-white p-4 sm:flex-row sm:justify-between sm:px-10">
            <Link href="/" className="text-xl font-bold text-gray-900">
                Rental Kendaraan
            </Link>

            <div className="flex flex-wrap justify-center gap-6 text-gray-700">
                <Link href="/">Beranda</Link>

                <details className="relative">
                    <summary className="cursor-pointer list-none">Layanan ▾</summary>
                    <div className="absolute left-0 z-10 mt-2 w-32 rounded-md border border-gray-200 bg-white py-1 shadow-md">
                        {services.map((service) => (
                            <Link key={service.href} href={service.href} className="block px-4 py-2 hover:bg-gray-100">
                                {service.label}
                            </Link>
                        ))}
                    </div>
                </details>

                {navLinks.map((link) => (
                    <Link key={link.href} href={link.href}>
                        {link.label}
                    </Link>
                ))}
            </div>

            <Link href="/layanan" className="text-sky-700">
                Pesan sekarang
            </Link>
        </nav>
    );
}