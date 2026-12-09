"use client";

import { useBookingModal } from "@/components/BookingModalContext";
import { CLINIC_CONFIG } from "@/config/clinic";

const MARQUEE_SEGMENTS = [
  "FREE DENTAL CHECKUP & CONSULTATION",
  "MON–SAT 5:00 PM – 8:30 PM",
  "BOOK YOUR FREE VISIT TODAY",
  `WHATSAPP: ${CLINIC_CONFIG.phone}`,
  "EVENING SPECIALIST CARE",
] as const;

const REPEAT_COUNT = 4;

function MarqueeTrack({ hidden = false }: { hidden?: boolean }) {
  return (
    <div
      className="flex shrink-0 items-center"
      aria-hidden={hidden || undefined}
    >
      {Array.from({ length: REPEAT_COUNT }).map((_, repeatIdx) => (
        <div key={repeatIdx} className="flex shrink-0 items-center">
          {MARQUEE_SEGMENTS.map((segment, segIdx) => {
            const isFreeOffer =
              segment === "FREE DENTAL CHECKUP & CONSULTATION";
            return (
              <span
                key={`${repeatIdx}-${segIdx}`}
                className="inline-flex items-center whitespace-nowrap"
              >
                <span
                  className={
                    isFreeOffer
                      ? "font-extrabold text-gold"
                      : "font-medium text-cream"
                  }
                >
                  {segment}
                </span>
                <span
                  aria-hidden="true"
                  className="mx-3.5 text-gold select-none"
                >
                  •
                </span>
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
}

export default function TopMarquee() {
  const { openBookingModal } = useBookingModal();

  return (
    <aside
      aria-label="Free dental checkup announcement and clinic hours"
      className="marquee-shell fixed top-0 left-0 right-0 z-50 flex h-9 items-center overflow-hidden border-b border-gold/25 bg-ink-2 text-[11px] tracking-[0.16em] uppercase"
    >
      <button
        type="button"
        onClick={() => openBookingModal()}
        aria-label="Book your free dental checkup and consultation"
        title="Book your free dental checkup and consultation"
        className="flex h-full w-full cursor-pointer items-center bg-transparent transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold"
      >
        <div className="animate-dentology-marquee items-center">
          <MarqueeTrack />
          <MarqueeTrack hidden />
        </div>
      </button>
    </aside>
  );
}
