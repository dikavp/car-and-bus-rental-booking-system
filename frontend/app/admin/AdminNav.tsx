"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const MENU = [
    { href: "/admin/dashboard", label: "Dashboard" },
    { href: "/admin", label: "Pesanan" },
    { href: "/admin/kendaraan", label: "Kendaraan" },
    { href: "/admin/jadwal", label: "Jadwal Bus" },
];

export default function AdminNav() {
    const pathname = usePathname();
    if (pathname === "/admin/login") return null;

    return (
        <nav className="admin-side">
            <b>Admin RentalKita</b>
            {MENU.map((item) => (
                <Link key={item.href} href={item.href} className={pathname === item.href ? "active" : ""}>
                    {item.label}
                </Link>
            ))}
        </nav>
    );
}