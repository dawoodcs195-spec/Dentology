"use client";

import { useEffect, useRef } from "react";
import { ArrowRight, Clock, MapPin, Phone } from "lucide-react";
import InteractiveMascot from "@/components/InteractiveMascot";
import { MaskedHeading } from "@/components/MotionReveal";
import { CLINIC_CONFIG } from "@/config/clinic";
import {
  animateStaggerReveal,
  gsap,
  prefersReducedMotion,
  registerMotionPlugins,
} from "@/lib/animations";
import location3dImage from "@/public/images/location-3d.webp";

const FALLBACK_MAP_EMBED_URL =
  "https://maps.google.com/maps?q=Arbab%20Plaza%20Board%20Bazar%20Peshawar&t=&z=16&ie=UTF8&iwloc=&output=embed";

export default function LocationSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    registerMotionPlugins();

    const section = sectionRef.current;
    const grid = gridRef.current;
    if (!section || !grid || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const headerMeta = section.querySelectorAll("[data-location-meta]");
      if (headerMeta.length) {
        animateStaggerReveal(headerMeta, {
          trigger: section,
          y: 24,
          duration: 0.72,
          stagger: 0.1,
          start: "top 86%",
        });
      }

      const cards = grid.querySelectorAll("[data-location-card]");
      if (cards.length) {
        animateStaggerReveal(cards, {
          trigger: grid,
          y: 32,
          duration: 0.75,
          stagger: 0.12,
          start: "top 86%",
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  const mapEmbedSrc = CLINIC_CONFIG.maps.embedUrl || FALLBACK_MAP_EMBED_URL;
  const googleMapsUrl =
    CLINIC_CONFIG.maps.placeUrl || CLINIC_CONFIG.maps.shareUrl;

  return (
    <section
      ref={sectionRef}
      id="location"
      aria-labelledby="location-heading"
      className="paper-grain relative scroll-mt-24 overflow-hidden bg-ink pt-16 pb-14 text-cream lg:py-24"
    >
      {/* Subtle warm ambient gold glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-gold/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-3.5 sm:px-5 lg:px-8">
        {/* Editorial Header with Dedicated 3D Location Mascot Slot */}
        <div className="mb-5 flex flex-col items-center gap-4 text-center lg:mb-10 lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:text-left">
          <div
            data-location-meta
            className="order-first shrink-0 will-change-transform lg:order-last"
          >
            <InteractiveMascot
              src={location3dImage}
              alt="Dentology 3D tooth mascot holding a golden location map pin"
              variant="dark"
              sizes="(min-width: 1280px) 320px, (min-width: 1024px) 288px, (min-width: 640px) 208px, 176px"
              className="mx-auto lg:mx-0"
              imageClassName="h-auto w-44 sm:w-52 lg:w-72 xl:w-80"
            />
          </div>

          <div className="max-w-2xl">
            <p
              data-location-meta
              className="text-[10px] font-bold tracking-[0.2em] text-gold uppercase will-change-transform lg:text-xs"
            >
              CLINIC LOCATION
            </p>

            <MaskedHeading
              as="h2"
              id="location-heading"
              className="mt-1 font-serif text-2xl leading-tight font-bold tracking-tight text-cream uppercase sm:text-3xl lg:mt-2 lg:text-5xl"
              lines={[
                <>
                  WHERE ARE <span className="text-gold">WE</span>
                </>,
              ]}
            />

            <p
              data-location-meta
              className="mx-auto mt-1.5 max-w-md text-xs leading-relaxed text-cream/80 will-change-transform sm:text-sm lg:mx-0 lg:mt-3 lg:max-w-2xl lg:text-base"
            >
              Visit Dentology for evening specialist consultations with
              convenient access on main Board Bazar, Peshawar.
            </p>
          </div>
        </div>

        {/* 2-Column Editorial Split on lg: | Compact Single-Screen Stack on < lg */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 items-stretch gap-3 sm:gap-4 lg:grid-cols-12 lg:gap-8"
        >
          {/* Left Column — Warm Cream Address & Hours Card */}
          <div
            data-location-card
            className="flex flex-col justify-between rounded-2xl border-2 border-ink/80 bg-cream p-3.5 text-ink shadow-hard-sm will-change-transform sm:p-5 lg:col-span-5 lg:p-8"
          >
            <div>
              {/* Card Header Row */}
              <div className="flex items-center gap-2.5 lg:gap-3.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-gold text-ink lg:h-11 lg:w-11">
                  <MapPin
                    className="h-4 w-4 lg:h-5 lg:w-5"
                    aria-hidden="true"
                  />
                </span>
                <h3 className="font-serif text-base font-bold tracking-tight text-ink sm:text-lg lg:text-2xl">
                  Arbab Plaza, Board Bazar
                </h3>
              </div>

              {/* Full Address Line */}
              <div className="mt-2.5 border-t border-ink/10 pt-2.5 lg:mt-6 lg:pt-5">
                <div className="flex items-start gap-2 lg:gap-3">
                  <span className="mt-0.5 hidden h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink text-gold lg:flex">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[10px] font-bold tracking-[0.14em] text-ink/55 uppercase lg:text-[11px]">
                      Full Address
                    </p>
                    <p className="mt-0.5 text-xs leading-snug font-medium text-ink/85 lg:text-sm lg:leading-relaxed lg:text-ink">
                      {CLINIC_CONFIG.address}
                    </p>
                  </div>
                </div>
              </div>

              {/* Mobile: 2-Column Hours & Direct Desk | Desktop: Stacked Detail Blocks */}
              <div className="mt-2.5 grid grid-cols-2 gap-2.5 border-t border-ink/10 pt-2.5 lg:mt-4 lg:block lg:space-y-4 lg:border-none lg:pt-0">
                {/* Evening Clinic Hours */}
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 hidden h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink text-gold lg:flex">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[10px] font-bold tracking-[0.14em] text-ink/55 uppercase lg:text-[11px]">
                      <span className="lg:hidden">Evening Hours</span>
                      <span className="hidden lg:inline">
                        Evening Clinic Hours
                      </span>
                    </p>
                    <p className="numeric-tabular mt-0.5 text-[11px] leading-snug font-semibold text-ink lg:text-sm">
                      <span className="lg:hidden">
                        Mon&ndash;Sat: 5:00 &ndash; 8:30 PM
                      </span>
                      <span className="hidden lg:inline">
                        Monday &ndash; Saturday: 5:00 PM &ndash; 8:30 PM
                      </span>
                    </p>
                    <p className="mt-0.5 text-[10px] font-medium text-ink/65 lg:text-xs">
                      <span className="lg:hidden">Sun: Closed</span>
                      <span className="hidden lg:inline">Sunday: Closed</span>
                    </p>
                  </div>
                </div>

                {/* Direct Desk Contact */}
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 hidden h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink text-gold lg:flex">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[10px] font-bold tracking-[0.14em] text-ink/55 uppercase lg:text-[11px]">
                      <span className="lg:hidden">Direct Desk</span>
                      <span className="hidden lg:inline">
                        Direct Desk Contact
                      </span>
                    </p>
                    <p className="numeric-tabular mt-0.5 text-[11px] leading-snug font-semibold text-ink lg:text-sm">
                      <a
                        href={`tel:${CLINIC_CONFIG.phoneInternational}`}
                        className="block transition-colors hover:text-gold-bright lg:inline"
                      >
                        {CLINIC_CONFIG.phone}
                      </a>
                      <span className="mx-1.5 hidden text-ink/35 lg:inline">
                        &bull;
                      </span>
                      <a
                        href={CLINIC_CONFIG.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 inline-block underline decoration-gold decoration-2 underline-offset-4 transition-colors hover:text-ink/75 lg:mt-0"
                      >
                        WhatsApp Desk
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile: Side-by-Side Buttons | Desktop: Stacked Pill Buttons */}
            <div className="mt-3 grid grid-cols-2 gap-2 lg:mt-7 lg:flex lg:flex-col lg:gap-3">
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-1.5 rounded-full border-2 border-ink bg-gold px-3 py-2.5 text-[11px] font-bold tracking-wider text-ink uppercase shadow-hard-sm transition-all hover:-translate-y-0.5 hover:bg-gold-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink lg:gap-2 lg:px-6 lg:py-3.5 lg:text-xs"
              >
                <span className="whitespace-nowrap lg:hidden">OPEN IN MAPS</span>
                <span className="hidden lg:inline">OPEN IN GOOGLE MAPS</span>
                <ArrowRight
                  className="h-3.5 w-3.5 shrink-0 lg:h-4 lg:w-4"
                  aria-hidden="true"
                />
              </a>

              <a
                href={`tel:${CLINIC_CONFIG.phoneInternational}`}
                className="flex w-full items-center justify-center gap-1.5 rounded-full bg-ink px-3 py-2.5 text-[11px] font-bold tracking-wider text-cream uppercase transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold lg:gap-2 lg:px-6 lg:py-3.5 lg:text-xs"
              >
                <Phone
                  className="h-3 w-3 shrink-0 text-gold lg:h-3.5 lg:w-3.5"
                  aria-hidden="true"
                />
                <span className="whitespace-nowrap">CALL CLINIC</span>
              </a>
            </div>
          </div>

          {/* Right Column — Full-Width Interactive Google Map */}
          <div
            data-location-card
            className="relative h-48 overflow-hidden rounded-2xl border-2 border-ink/80 bg-cream shadow-hard-sm will-change-transform sm:h-60 lg:col-span-7 lg:h-auto lg:min-h-[380px]"
          >
            <iframe
              title="Dentology Clinic Location - Arbab Plaza, Board Bazar, Peshawar"
              src={mapEmbedSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="h-full w-full border-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
