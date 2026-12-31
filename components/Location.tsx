import { Marcellus } from "next/font/google";
import { HOTEL_INFO, NEARBY_PLACES } from "@/data/hotel";
import { MapPin, Phone, Navigation } from "lucide-react";
import Reveal from "@/components/Reveal";

const display = Marcellus({ subsets: ["latin"], weight: "400" });

export default function Location() {
  return (
    <section id="lokasi" className="bg-amber-50 py-20 text-red-950 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="mb-12 max-w-xl">
          <h2 className={`${display.className} text-4xl md:text-5xl`}>
            Lokasi &amp; Akses Sekitar
          </h2>
          <p className="mt-4 leading-relaxed text-red-950/70">
            Terhubung ke jalur utama Kota Langsa dengan akses cepat ke pusat
            perbelanjaan dan transportasi.
          </p>
        </Reveal>

        <div className="grid items-stretch gap-8 lg:grid-cols-12">
          {/* Peta berbingkai lengkung */}
          <Reveal className="min-h-[420px] lg:col-span-7">
          <div className="h-full min-h-[420px] overflow-hidden rounded-b-2xl rounded-t-[10rem] border border-red-950/10 bg-white p-3">
            <iframe
              src={HOTEL_INFO.mapsEmbedUrl}
              title={`Peta ${HOTEL_INFO.name}`}
              className="h-full min-h-[396px] w-full rounded-b-xl rounded-t-[9.25rem] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          </Reveal>

          <Reveal className="flex lg:col-span-5">
            <div className="flex w-full flex-col">
              <div className="flex gap-4">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-red-800" />
                <div>
                  <h3 className="font-semibold">Alamat Lengkap</h3>
                  <p className="mt-1 leading-relaxed text-red-950/70">
                    {HOTEL_INFO.address}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex gap-4">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-red-800" />
                <div>
                  <h3 className="font-semibold">Telepon / WhatsApp</h3>
                  <a
                    href={`https://wa.me/${HOTEL_INFO.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block text-red-800 underline underline-offset-4 hover:text-red-600"
                  >
                    {HOTEL_INFO.phone}
                  </a>
                </div>
              </div>

              {/* Jarak ke titik terdekat */}
              <div className="mt-8 flex-1">
                <h3 className={`${display.className} mb-3 text-2xl`}>
                  Titik Terdekat
                </h3>
                <ul>
                  {NEARBY_PLACES.map((place) => (
                    <li
                      key={place.name}
                      className="flex items-baseline gap-3 py-2.5"
                    >
                      <span>{place.name}</span>
                      <span
                        aria-hidden="true"
                        className="min-w-6 flex-1 border-b border-dotted border-red-950/30"
                      />
                      <span className="shrink-0 font-semibold text-red-900">
                        {place.distance}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Hotel+De+Farasat+Langsa"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 flex items-center justify-center gap-2 rounded-full bg-red-900 px-6 py-4 text-sm font-semibold text-amber-50 transition-colors hover:bg-red-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-900"
              >
                <Navigation className="h-4 w-4" />
                Buka di Google Maps
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}