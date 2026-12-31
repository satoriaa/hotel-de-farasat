import { Marcellus } from "next/font/google";
import { HOTEL_INFO, REDDOORZ_URL } from "@/data/hotel";

const display = Marcellus({ subsets: ["latin"], weight: "400" });

const NAV_LINKS = [
  { name: "Beranda", href: "#beranda" },
  { name: "Pilihan Kamar", href: "#kamar" },
  { name: "Fasilitas", href: "#fasilitas" },
  { name: "Lokasi", href: "#lokasi" },
];

const OTA_LINKS = [
  { name: "RedDoorz", href: REDDOORZ_URL },
  {
    name: "Traveloka",
    href: "https://www.traveloka.com/id-id/hotel/indonesia/de-farasat-hotel-syariah-redpartner-9000004123456",
  },
  { name: "tiket.com", href: "https://www.tiket.com/hotel" },
  { name: "Booking.com", href: "https://www.booking.com" },
];

const linkClass =
  "text-red-100/75 underline-offset-4 hover:text-amber-200 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-200";

export default function Footer() {
  return (
    <footer className="bg-red-950 text-amber-50">
      {/* Pita motif pucuk rebung, sama seperti di hero */}
      <div
        aria-hidden="true"
        className="h-4 bg-[length:24px_16px] bg-repeat-x"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='16'%3E%3Cpath d='M0 0h24L12 16z' fill='%23fcd34d'/%3E%3Cpath d='M6 0h12l-6 8z' fill='%23450a0a'/%3E%3C/svg%3E\")",
        }}
      />

      <div className="mx-auto max-w-6xl px-4 pb-8 pt-14 sm:px-6">
        <div className="grid gap-10 pb-12 sm:grid-cols-2 md:grid-cols-[2fr_1fr_1fr]">
          <div className="sm:col-span-2 md:col-span-1">
            <p className={`${display.className} text-3xl`}>{HOTEL_INFO.name}</p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-red-100/75">
              {HOTEL_INFO.address}
            </p>
            <a
              href={`https://wa.me/${HOTEL_INFO.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block rounded-full bg-amber-300 px-6 py-3 text-sm font-semibold text-red-950 transition-colors hover:bg-amber-200"
            >
              Telp/WA: {HOTEL_INFO.phone}
            </a>
          </div>

          <nav aria-label="Navigasi footer">
            <h2 className={`${display.className} mb-4 text-xl`}>Navigasi</h2>
            <ul className="space-y-3 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className={linkClass}>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className={`${display.className} mb-4 text-xl`}>Pesan juga di</h2>
            <ul className="space-y-3 text-sm">
              {OTA_LINKS.map((ota) => (
                <li key={ota.name}>
                  <a
                    href={ota.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    {ota.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-amber-200/20 pt-6 text-xs text-red-100/60 sm:flex-row sm:justify-between">
          <span>
            © 2026 {HOTEL_INFO.name}. Seluruh hak cipta dilindungi.
          </span>
          <span>
            Check-in {HOTEL_INFO.checkIn}, check-out {HOTEL_INFO.checkOut}
          </span>
        </div>
      </div>
    </footer>
  );
}