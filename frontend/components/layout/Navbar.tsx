"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";

const links = [
    { label: "Beranda", href: "/" },
    { label: "Mobil", href: "/layanan" },
    { label: "Tiket Bus", href: "/tiket-bus" },
    { label: "Cek Booking", href: "/cek-booking" },
    { label: "Tentang", href: "/tentang" },
];

export default function Navbar() {
    const [open, setOpen] = useState(false);
    const pathname = usePathname();

    if (pathname.startsWith("/admin")) return null;
    return (
        <nav className="site-nav">
            <Link href="/" className="site-brand">RentalKita</Link>

            <button type="button" className="nav-toggle" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
                {open ? "✕" : "☰"}
            </button>

            <div className={open ? "nav-links open" : "nav-links"}>
                {links.map((link) => (
                    <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>
                        {link.label}
                    </Link>
                ))}
            </div>

            <Link href="/layanan" className="nav-cta">Pesan sekarang</Link>
        </nav>
    );
}