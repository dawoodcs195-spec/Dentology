import { CLINIC_CONFIG } from "@/config/clinic";

const MARQUEE_SEGMENTS = [
  "EVENING SPECIALIST CARE",
  "MON–SAT 5:00 PM – 8:30 PM",
  "FLAT NO. 6-B, ARBAB PLAZA, BOARD, PESHAWAR",
  `WHATSAPP: ${CLINIC_CONFIG.phone}`,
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
            const isWhatsApp = segment.startsWith("WHATSAPP:");
            return (
              <span
                key={`${repeatIdx}-${segIdx}`}
                className="inline-flex items-center whitespace-nowrap"
              >
                <span
                  className={
                    isWhatsApp
                      ? "font-semibold text-gold-soft"
                      : "font-medium text-cream/90"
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
  return (
    <aside
      aria-label="Clinic hours, address, and WhatsApp contact"
      className="marquee-shell fixed top-0 left-0 right-0 z-50 flex h-9 items-center overflow-hidden border-b border-gold/25 bg-ink-2 text-[11px] tracking-[0.16em] uppercase"
    >
      <a
        href={CLINIC_CONFIG.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex w-full items-center focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold"
        title={`WhatsApp ${CLINIC_CONFIG.name}: ${CLINIC_CONFIG.phone}`}
      >
        <div className="animate-dentology-marquee items-center">
          <MarqueeTrack />
          <MarqueeTrack hidden />
        </div>
      </a>
    </aside>
  );
}
