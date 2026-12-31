import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import "./globals.css";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "RentalIn",
  description: "Layanan rental mobil dan bus",
};

export default function RootLayout({ children, }: Readonly<{ children: React.ReactNode; }>) {
  return (
    <html lang="id">
      <body>
        <Suspense><Navbar /></Suspense>
        {children}
      </body>
    </html>
  );
}