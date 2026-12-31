"use client";

import { useState } from "react";
import { Marcellus } from "next/font/google";
import { HOTEL_INFO } from "@/data/hotel";
import { Menu, X, MessageCircle } from "lucide-react";

const display = Marcellus({ subsets: ["latin"], weight: "400" });

const NAV_LINKS = [
  { label: "Beranda", href: "#beranda" },
  { label: "Kamar", href: "#kamar" },
  { label: "Fasilitas", href: "#fasilitas" },
  { label: "Lokasi", href: "#lokasi" },
];

const focusClass =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-200";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const waText = encodeURIComponent(
    `Halo ${HOTEL_INFO.name}, saya ingin menanyakan ketersediaan kamar.`
  );
  const waHref = `https://wa.me/${HOTEL_INFO.whatsapp}?text=${waText}`;

  return (
    <header className="sticky top-0 z-40 border-b border-amber-300/30 bg-red-950 text-amber-50">
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href="#beranda" className={`min-w-0 leading-tight ${focusClass}`}>
          <span className={`${display.className} block truncate text-xl`}>
            {HOTEL_INFO.name}
          </span>
          <span className="mt-0.5 block truncate text-[11px] text-amber-200/80">
            {HOTEL_INFO.fullName}
          </span>
        </a>

        <nav aria-label="Menu utama" className="hidden items-center gap-8 text-sm md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`py-2 text-red-100/85 underline-offset-8 hover:text-amber-200 hover:underline ${focusClass}`}
            >
              {item.label}
            </a>
          ))}
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 rounded-full bg-amber-300 px-5 py-2.5 font-semibold text-red-950 transition-colors hover:bg-amber-200 ${focusClass}`}
          >
            <MessageCircle className="h-4 w-4" />
            Reservasi
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label={open ? "Tutup menu" : "Buka menu"}
          aria-expanded={open}
          aria-controls="menu-mobile"
          className={`shrink-0 rounded-full border border-amber-200/40 p-2.5 md:hidden ${focusClass}`}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <nav
          id="menu-mobile"
          aria-label="Menu utama"
          className="mobile-menu-enter absolute inset-x-0 top-full bg-amber-50 px-4 pb-5 pt-2 text-red-950 shadow-xl md:hidden"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={`${display.className} block border-b border-red-950/10 py-3.5 text-lg`}
            >
              {item.label}
            </a>
          ))}
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="mt-4 flex items-center justify-center gap-2 rounded-full bg-red-900 py-3.5 text-sm font-semibold text-amber-50"
          >
            <MessageCircle className="h-4 w-4" />
            Reservasi via WhatsApp
          </a>
        </nav>
      )}
    </header>
  );
}