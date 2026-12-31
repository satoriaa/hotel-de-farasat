import Image from "next/image";
import { Marcellus } from "next/font/google";
import { ROOMS, HOTEL_INFO } from "@/data/hotel";
import { Users, Maximize, MessageCircle, Check, BedDouble } from "lucide-react";
import Reveal from "@/components/Reveal";

const display = Marcellus({ subsets: ["latin"], weight: "400" });

export default function Rooms() {
  return (
    <section id="kamar" className="bg-amber-50 py-20 text-red-950 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="mb-14 max-w-xl">
          <h2 className={`${display.className} text-4xl md:text-5xl`}>
            Pilihan Kamar
          </h2>
          <p className="mt-4 leading-relaxed text-red-950/70">
            Bersih, nyaman, dan harga terjangkau untuk setiap kebutuhan
            perjalanan Anda.
          </p>
        </Reveal>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {ROOMS.map((room, index) => {
            const waText = encodeURIComponent(
              `Halo ${HOTEL_INFO.name}, saya ingin menanyakan ketersediaan kamar ${room.name}.`
            );
            // Tambahkan field `image` di data/hotel untuk menampilkan foto
            const { image } = room as typeof room & { image?: string };

            return (
              <Reveal
                key={room.name}
                delay={index * 90}
                className="h-full"
              >
              <article className="group flex h-full flex-col rounded-b-2xl rounded-t-[10rem] border border-red-950/10 bg-white p-3 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-amber-500 hover:shadow-[0_16px_40px_rgba(69,10,10,0.10)]">
                {/* Foto berbingkai lengkung, senada dengan hero */}
                <div className="relative h-64 overflow-hidden rounded-t-[9.25rem] bg-red-950">
                  {image ? (
                    <Image
                      src={image}
                      alt={`Kamar ${room.name}`}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full flex-col items-center justify-center gap-2 text-amber-200/80">
                      <BedDouble className="h-10 w-10" />
                      <span className="text-sm">Foto segera hadir</span>
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col px-3 pb-3 pt-5">
                  <h3 className={`${display.className} text-2xl`}>{room.name}</h3>

                  <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-red-950/70">
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="h-4 w-4 text-red-800" />
                      {room.capacity}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Maximize className="h-4 w-4 text-red-800" />
                      {room.size}
                    </span>
                  </div>

                  <p className="mt-4 flex-1 text-sm leading-relaxed text-red-950/70">
                    {room.description}
                  </p>

                  <ul className="mt-5 grid grid-cols-2 gap-2 text-sm">
                    {room.features.slice(0, 4).map((feature) => (
                      <li key={feature} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 border-t border-dashed border-red-950/20 pt-5">
                    <p className="text-sm text-red-950/60">Mulai dari</p>
                    <p>
                      <span className={`${display.className} text-3xl text-red-900`}>
                        {room.price}
                      </span>
                      <span className="text-sm text-red-950/60"> /malam</span>
                    </p>

                    <a
                      href={`https://wa.me/${HOTEL_INFO.whatsapp}?text=${waText}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 flex items-center justify-center gap-2 rounded-full bg-red-900 px-5 py-3 text-sm font-semibold text-amber-50 transition-colors hover:bg-red-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-900"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Pesan {room.name}
                    </a>
                  </div>
                </div>
              </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}