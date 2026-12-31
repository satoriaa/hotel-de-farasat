import { Marcellus } from "next/font/google";
import { FACILITIES } from "@/data/hotel";
import { Check, ShieldCheck, IdCard, CigaretteOff, Coffee } from "lucide-react";
import Reveal from "@/components/Reveal";

const display = Marcellus({ subsets: ["latin"], weight: "400" });

const SYARIAH_POLICIES = [
  {
    icon: IdCard,
    text: "Tamu pasangan wajib menunjukkan identitas resmi / bukti nikah sah saat check-in.",
  },
  {
    icon: CigaretteOff,
    text: "Area kamar bebas rokok serta dilarang membawa minuman beralkohol.",
  },
  {
    icon: Coffee,
    text: "Tarif kamar umumnya belum termasuk sarapan; konfirmasi ketersediaan saat reservasi.",
  },
];

export default function Facilities() {
  return (
    <section id="fasilitas" className="bg-red-950 py-20 text-amber-50 md:py-24">
      <div className="mx-auto grid max-w-6xl items-start gap-14 px-4 sm:px-6 lg:grid-cols-[1.25fr_1fr]">
        <Reveal>
          <h2 className={`${display.className} text-4xl md:text-5xl`}>
            Fasilitas &amp; Kenyamanan
          </h2>
          <p className="mt-4 max-w-xl leading-relaxed text-red-100/80">
            Kebutuhan dasar yang disiapkan dengan baik untuk mendukung istirahat
            nyaman setelah perjalanan bisnis maupun liburan keluarga.
          </p>

          <ul className="mt-10 grid gap-x-8 sm:grid-cols-2">
            {FACILITIES.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 border-t border-amber-200/20 py-4"
              >
                <Check className="h-5 w-5 shrink-0 text-amber-300" />
                {item}
              </li>
            ))}
          </ul>
        </Reveal>

        {/* Kartu kebijakan berbentuk lengkung, senada dengan hero dan kamar */}
        <Reveal delay={120}>
          <div className="rounded-b-2xl rounded-t-[11rem] bg-amber-50 px-6 pb-8 pt-12 text-red-950 sm:px-9">
            <div className="text-center">
              <ShieldCheck className="mx-auto h-9 w-9 text-red-800" />
              <h3 className={`${display.className} mt-3 text-2xl md:text-3xl`}>
                Kebijakan Syariah &amp; Tamu
              </h3>
              <p className="mx-auto mt-2 max-w-xs text-sm text-red-950/70">
                Demi menjaga kenyamanan dan ketenangan seluruh tamu selama
                menginap.
              </p>
            </div>

            <ul className="mt-8">
              {SYARIAH_POLICIES.map(({ icon: Icon, text }) => (
                <li
                  key={text}
                  className="flex gap-4 border-t border-dashed border-red-950/20 py-4 text-sm leading-relaxed"
                >
                  <Icon className="mt-0.5 h-5 w-5 shrink-0 text-red-800" />
                  {text}
                </li>
              ))}
            </ul>

            <p className="mt-2 rounded-xl bg-amber-200/60 p-4 text-sm leading-relaxed">
              Punya pertanyaan mengenai kebijakan atau kebutuhan khusus? Hubungi
              resepsionis kami sebelum kedatangan.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}