"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const MENU = [
    { href: "/admin", label: "Pesanan" },
    { href: "/admin/dashboard", label: "Dashboard" },
    { href: "/admin/kendaraan", label: "Kendaraan" },
    { href: "/admin/jadwal", label: "Jadwal Bus" },
];

export default function AdminNav() {
    const pathname = usePathname();
    if (pathname === "/admin/login") return null;

    return (
        <nav className="flex flex-wrap gap-4 p-4">
            {MENU.map((item) => (
                <Link key={item.href} href={item.href} className={pathname === item.href ? "font-bold underline" : ""}>
                    {item.label}
                </Link>
            ))}
        </nav>
    );
}