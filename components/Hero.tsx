"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { Marcellus } from "next/font/google";
import { HOTEL_INFO, REDDOORZ_URL } from "@/data/hotel";
import {
  ShieldCheck,
  Clock,
  MapPin,
  MessageCircle,
  ExternalLink,
  ArrowDown,
} from "lucide-react";

const display = Marcellus({ subsets: ["latin"], weight: "400" });

const NAV_HEIGHT = 72; // samakan dengan tinggi Navbar
const OPEN_DISTANCE = 0.9; // panjang scroll untuk membuka pintu (x tinggi layar)

export default function Hero() {
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!track || !stage) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let top = NAV_HEIGHT;
    let distance = 1;
    let frame = 0;

    const update = () => {
      frame = 0;
      const passed = top - track.getBoundingClientRect().top;
      const progress = reduced.matches
        ? 1
        : Math.min(1, Math.max(0, passed / distance));
      stage.style.setProperty("--open", progress.toFixed(4));
    };

    const measure = () => {
      if (reduced.matches) {
        stage.style.position = "relative";
        stage.style.top = "0px";
        track.style.height = "auto";
      } else {
        const height = stage.offsetHeight;
        // Di layar pendek (HP), tahan setelah bagian foto terlihat penuh
        top = Math.min(NAV_HEIGHT, window.innerHeight - height);
        distance = window.innerHeight * OPEN_DISTANCE;
        stage.style.position = "sticky";
        stage.style.top = `${top}px`;
        track.style.height = `${height + distance}px`;
      }
      update();
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    reduced.addEventListener("change", measure);
    measure();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      reduced.removeEventListener("change", measure);
    };
  }, []);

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

  // Jangan beri overflow-hidden pada section: sticky akan berhenti bekerja
  return (
    <section id="beranda" className="relative bg-red-950 text-white">
      <div ref={trackRef}>
        <div ref={stageRef}>
          <div className="mx-auto grid max-w-6xl items-end gap-12 px-4 pt-10 sm:px-6 md:pt-16 lg:grid-cols-[1.1fr_0.9fr]">
            {/* Teks dan tombol */}
            <div className="self-center lg:pb-16">
              <h1
                className={`hero-enter ${display.className} text-4xl leading-[1.12] text-amber-50 sm:text-5xl lg:text-6xl`}
              >
                Menginap Tenang &amp; Nyaman di {HOTEL_INFO.name}
              </h1>

              <p className="hero-enter-delay mt-6 max-w-lg text-base leading-relaxed text-red-100/85 sm:text-lg">
                Pilihan tepat untuk istirahat bersama keluarga maupun
                perjalanan bisnis. Kamar ber-AC, Wi-Fi gratis, dan akses mudah
                ke pusat kota. Pesan langsung tanpa biaya tambahan.
              </p>

              <div className="hero-enter-actions mt-9">
                <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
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
                    href={REDDOORZ_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 rounded-full border border-amber-200/50 px-7 py-4 font-semibold text-amber-50 transition-colors hover:border-amber-200 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-200"
                  >
                    Pesan via RedDoorz
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
                <a
                  href="#kamar"
                  className="mt-3 flex items-center justify-center gap-2 py-2 text-sm text-amber-200 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-200 sm:inline-flex"
                >
                  Lihat Tipe Kamar
                  <ArrowDown className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Foto berbingkai lengkung dengan pintu */}
            <div className="relative mx-auto w-full max-w-md lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute -inset-x-3 -top-3 bottom-0 rounded-t-full border border-b-0 border-amber-300/50"
              />
              <div className="hero-image-enter relative aspect-[4/5] overflow-hidden rounded-t-full lg:aspect-auto lg:h-[560px]">
                <Image
                  src="/images/hero-current.jpg"
                  alt={HOTEL_INFO.fullName}
                  fill
                  priority
                  sizes="(min-width: 1024px) 45vw, (min-width: 480px) 448px, 100vw"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-red-950/40 to-transparent" />

                {/* Dua daun pintu */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 [perspective:1200px]"
                >
                  <Door side="left" />
                  <Door side="right" />
                </div>

                {/* Petunjuk, memudar begitu mulai di-scroll */}
                <p
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-5 text-center text-sm text-amber-100 motion-reduce:hidden"
                  style={{ opacity: "calc(1 - var(--open, 0) * 6)" }}
                >
                  Gulir untuk membuka pintu
                </p>
              </div>
            </div>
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

function Door({ side }: { side: "left" | "right" }) {
  const left = side === "left";

  return (
    <div
      className={`absolute inset-y-0 w-1/2 border-amber-300/70 bg-gradient-to-b from-red-900 to-[#2a0606] motion-reduce:hidden ${
        left ? "left-0 origin-left border-r" : "right-0 origin-right border-l"
      }`}
      style={{
        transform: `rotateY(calc(var(--open, 0) * ${left ? -105 : 105}deg))`,
      }}
    >
      {/* Panel ukiran */}
      <div className="absolute inset-x-3 top-[22%] h-[32%] rounded-t-full border-2 border-amber-300/50" />
      <div className="absolute inset-x-3 bottom-[14%] h-[26%] border-2 border-amber-300/50" />
      {/* Gagang */}
      <div
        className={`absolute top-[58%] h-10 w-2 rounded-full bg-amber-300 ${
          left ? "right-3" : "left-3"
        }`}
      />
    </div>
  );
}