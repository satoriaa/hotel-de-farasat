import { HOTEL_INFO } from "@/data/hotel";
import { MessageCircle } from "lucide-react";

export default function FloatingWA() {
  const waText = encodeURIComponent(
    `Halo ${HOTEL_INFO.name}, saya ingin bertanya mengenai reservasi kamar.`
  );

  return (
    <a
      href={`https://wa.me/${HOTEL_INFO.whatsapp}?text=${waText}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Reservasi WA"
      className="fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom))] right-5 z-50 flex h-14 min-w-14 items-center justify-center gap-2 rounded-full border-2 border-red-950 bg-amber-300 text-red-950 shadow-[0_10px_28px_rgba(69,10,10,0.35)] transition-colors hover:bg-amber-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-800 sm:px-6"
    >
      <MessageCircle className="h-6 w-6 sm:h-5 sm:w-5" />
      <span className="hidden text-sm font-semibold sm:inline">
        Reservasi WA
      </span>
    </a>
  );
}