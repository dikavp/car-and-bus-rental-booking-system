import Link from "next/link";

const navLinks = [
    {label: "Beranda", href:"/"},
    {label: "Layanan", href: "/layanan"},
    {label: "Cek Booking", href: "/cek-booking"},
    {label: "Tentang", href: "/tentang"},
];

export default function Navbar(){
    return(
        <nav className="navbar">
            <Link href="/" className="navbar-brand">rental kendaraan</Link>
            <div className="navbar-menu">
                {navLinks.map((link) => (
                    <Link key={link.href} href ={link.href}>
                        {link.label}
                    </Link>
                ))};
            </div>
            <Link href="/layanan" className="text-sky-700 hover:text-sky-500">Pesan sekarang</Link>
        </nav>
    );
}