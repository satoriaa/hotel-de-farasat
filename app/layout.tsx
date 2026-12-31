import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Hotel De Farasat Langsa | Penginapan Syariah Nyaman & Strategis",
  description:
    "Reservasi langsung Hotel De Farasat (De Farasat Hotel Syariah) di Jl. Nuruddin Ar-Raniry, Langsa. Kamar bersih ber-AC, Wi-Fi gratis, dan lokasi strategis.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className="scroll-smooth">
      <body className={`${plusJakartaSans.className} bg-white text-slate-800 antialiased`}>
        {children}
      </body>
    </html>
  );
}