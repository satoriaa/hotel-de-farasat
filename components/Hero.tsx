import Image from "next/image";
import { Marcellus } from "next/font/google";
import { HOTEL_INFO } from "@/data/hotel";
import { ShieldCheck, Clock, MapPin, MessageCircle } from "lucide-react";

const display = Marcellus({ subsets: ["latin"], weight: "400" });

export default function Hero() {
  const waText = encodeURIComponent(
    `Halo ${HOTEL_INFO.name}, saya ingin melakukan reservasi kamar.`
  );

  const info = [
    {
      icon: Clock,
      title: "Waktu Check-in / Out",
      lines: [HOTEL_INFO.checkIn, HOTEL_INFO.checkOut],
    },
    {
      icon: MapPin,
      title: "Lokasi Strategis",
      lines: ["Jl. Nuruddin Ar-Raniry, Langsa"],
    },
    {
      icon: ShieldCheck,
      title: "Lingkungan Syariah",
      lines: ["Bebas rokok dan alkohol"],
    },
  ];

  return (
    <section id="beranda" className="relative overflow-hidden bg-red-950 text-white">
      <div className="mx-auto grid max-w-6xl items-end gap-12 px-4 pt-16 sm:px-6 md:pt-20 lg:grid-cols-[1.1fr_0.9fr]">
        {/* Teks dan tombol */}
        <div className="self-center lg:pb-16">
          <h1
            className={`${display.className} text-4xl leading-[1.12] text-amber-50 sm:text-5xl lg:text-6xl`}
          >
            Menginap Tenang &amp; Nyaman di {HOTEL_INFO.name}
          </h1>

          <p className="mt-6 max-w-lg text-base leading-relaxed text-red-100/85 sm:text-lg">
            Pilihan tepat untuk istirahat bersama keluarga maupun perjalanan
            bisnis. Kamar ber-AC, Wi-Fi gratis, dan akses mudah ke pusat kota.
            Pesan langsung tanpa biaya tambahan.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={`https://wa.me/${HOTEL_INFO.whatsapp}?text=${waText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-amber-300 px-7 py-4 font-semibold text-red-950 transition-colors hover:bg-amber-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-200"
            >
              <MessageCircle className="h-5 w-5" />
              Pesan via WhatsApp
            </a>
            <a
              href="#kamar"
              className="inline-flex items-center justify-center rounded-full border border-amber-200/40 px-7 py-4 font-medium text-amber-50 transition-colors hover:border-amber-200 hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-200"
            >
              Lihat Tipe Kamar
            </a>
          </div>
        </div>

        {/* Foto berbingkai lengkung */}
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div
            aria-hidden="true"
            className="absolute -inset-x-3 -top-3 bottom-0 rounded-t-full border border-b-0 border-amber-300/50"
          />
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-full lg:aspect-auto lg:h-[560px]">
            <Image
              src="/images/hero-current.jpg"
              alt={HOTEL_INFO.fullName}
              fill
              priority
              sizes="(min-width: 1024px) 45vw, (min-width: 480px) 448px, 100vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-red-950/40 to-transparent" />
          </div>
        </div>
      </div>

      {/* Pita motif pucuk rebung */}
      <div
        aria-hidden="true"
        className="h-4 bg-[length:24px_16px] bg-repeat-x"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='16'%3E%3Cpath d='M0 16L12 0l12 16z' fill='%23fcd34d'/%3E%3Cpath d='M6 16l6-8 6 8z' fill='%23450a0a'/%3E%3C/svg%3E\")",
        }}
      />

      {/* Info singkat */}
      <div className="bg-amber-50 text-red-950">
        <ul className="mx-auto grid max-w-6xl divide-y divide-red-950/10 px-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-6">
          {info.map(({ icon: Icon, title, lines }) => (
            <li key={title} className="flex items-start gap-3 py-5 sm:px-5 sm:first:pl-0">
              <Icon className="mt-0.5 h-5 w-5 shrink-0 text-red-800" />
              <div className="text-sm leading-relaxed">
                <p className="font-semibold">{title}</p>
                {lines.map((line) => (
                  <p key={line} className="text-red-950/70">
                    {line}
                  </p>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}