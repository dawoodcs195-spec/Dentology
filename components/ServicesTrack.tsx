"use client";

import { useEffect, useRef, type MouseEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Activity,
  ArrowRight,
  Award,
  Crown,
  Gem,
  HeartPulse,
  Layers,
  Shield,
  ShieldPlus,
  Smile,
  Sparkles,
  Stethoscope,
  Wand2,
  type LucideIcon,
} from "lucide-react";
import {
  CLINIC_CONFIG,
  type Treatment,
  type TreatmentCategory,
} from "@/config/clinic";

const TREATMENT_ICONS: Record<string, LucideIcon> = {
  "gic-filling": Shield,
  "composite-filling": Layers,
  "simple-extraction": Stethoscope,
  "pfm-crown": Crown,
  "scaling-and-polishing": Sparkles,
  "impacted-extraction": HeartPulse,
  "root-canal-treatment": Activity,
  "zirconium-crown": Award,
  "teeth-bleaching": Wand2,
  dentures: Smile,
  "dental-implants": ShieldPlus,
  veneers: Gem,
};

const CATEGORY_BADGE_STYLES: Record<TreatmentCategory, string> = {
  Implants: "bg-ink text-gold border-ink",
  Surgery: "bg-ink-2 text-sand border-ink",
  Cosmetics: "bg-gold/30 text-ink border-gold",
  Restorative: "bg-sand text-ink border-ink/25",
};

export default function ServicesTrack() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!section || !viewport || !track) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const getScrollDistance = () =>
        Math.max(0, track.scrollWidth - viewport.clientWidth);

      const tween = gsap.to(track, {
        x: () => -getScrollDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${getScrollDistance()}`,
          pin: true,
          scrub: prefersReducedMotion ? true : 0.85,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressRef.current) {
              progressRef.current.style.transform = `scaleX(${self.progress})`;
            }
          },
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
        gsap.set(track, { clearProps: "transform" });
        if (progressRef.current) {
          progressRef.current.style.transform = "scaleX(0)";
        }
      };
    });

    return () => {
      mm.revert();
    };
  }, []);

  const handleSelectTreatment = (
    event: MouseEvent<HTMLAnchorElement>,
    treatment: Treatment
  ) => {
    event.preventDefault();

    const params = new URLSearchParams(window.location.search);
    params.set("treatment", treatment.name);
    const nextUrl = `${window.location.pathname}?${params.toString()}#book`;
    window.history.replaceState(null, "", nextUrl);

    try {
      window.sessionStorage.setItem(
        "dentology:selected-treatment",
        treatment.name
      );
    } catch {
      // Ignore storage quota / private mode restrictions
    }

    window.dispatchEvent(
      new CustomEvent("dentology:select-treatment", {
        detail: {
          name: treatment.name,
          slug: treatment.slug,
          category: treatment.category,
          startingPrice: treatment.startingPrice,
        },
      })
    );

    const bookTarget = document.getElementById("book");
    if (bookTarget) {
      bookTarget.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="services"
      aria-labelledby="services-heading"
      className="paper-grain relative overflow-hidden border-t border-gold/20 bg-gradient-to-b from-ink via-ink-2 to-ink py-20 md:flex md:min-h-screen md:flex-col md:justify-center md:py-16"
    >
      {/* Ambient top gold hairline glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-px w-3/4 -translate-x-1/2 bg-gradient-to-r from-transparent via-gold/60 to-transparent"
      />

      {/* Section Header */}
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.22em] text-gold uppercase">
              <span
                aria-hidden="true"
                className="h-px w-6 bg-gold"
              />
              <span>CLINICAL SERVICES • 12 CORE TREATMENTS</span>
            </p>
            <h2
              id="services-heading"
              className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-cream sm:text-4xl lg:text-[2.65rem] lg:leading-[1.1]"
            >
              Transparent Treatments &amp;{" "}
              <span className="font-editorial font-normal text-gold-soft">
                Starting Estimates
              </span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-cream/75 sm:text-base">
              Clear starting estimates in PKR with zero hidden charges. Final
              personalized treatment plans are confirmed following your in-clinic
              specialist examination.
            </p>
          </div>

          <div className="flex flex-col items-start gap-2.5 md:items-end">
            <div className="flex flex-wrap gap-1.5">
              {CLINIC_CONFIG.categories.map((category) => (
                <span
                  key={category}
                  className="rounded-full border border-gold/30 bg-ink/70 px-3 py-1 text-[11px] font-medium tracking-wider text-sand uppercase"
                >
                  {category}
                </span>
              ))}
            </div>
            <p className="text-xs font-medium tracking-wider text-gold-soft/85 uppercase">
              <span className="hidden md:inline">
                Scroll vertically to glide through all 12 treatments →
              </span>
              <span className="md:hidden">
                Swipe horizontally to explore all 12 treatments →
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* Horizontal Cards Viewport (Pinned GSAP on md+, Native Snap Swipe on < md) */}
      <div
        ref={viewportRef}
        className="mt-10 w-full overflow-x-auto snap-x snap-mandatory no-scrollbar md:mt-12 md:overflow-hidden"
      >
        <div
          ref={trackRef}
          className="flex w-max items-stretch gap-5 px-5 pt-3 pb-7 sm:px-6 md:gap-7 md:px-10 lg:px-16 xl:px-24 will-change-transform"
        >
          {CLINIC_CONFIG.treatments.map((treatment, index) => {
            const Icon = TREATMENT_ICONS[treatment.slug] ?? Sparkles;
            const isEven = index % 2 === 0;
            const tiltClass = isEven ? "-rotate-1" : "rotate-1";
            const numberLabel = String(index + 1).padStart(2, "0");

            return (
              <article
                key={treatment.slug}
                className={`paper-grain group relative flex w-[82vw] max-w-[330px] shrink-0 snap-center flex-col justify-between rounded-2xl border-2 border-ink bg-cream p-6 text-ink shadow-hard-gold-sm transition-all duration-300 ease-out hover:z-10 hover:rotate-0 hover:-translate-y-1.5 md:w-[340px] lg:w-[360px] ${tiltClass}`}
              >
                <div>
                  {/* Card Top Row: Category Pill + Icon Badge */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span
                        className={`inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-bold tracking-[0.14em] uppercase ${CATEGORY_BADGE_STYLES[treatment.category]}`}
                      >
                        {treatment.category}
                      </span>
                      <span className="numeric-tabular text-xs font-semibold text-ink/45">
                        {numberLabel}
                      </span>
                    </div>

                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-ink text-gold transition-transform duration-300 group-hover:scale-105 group-hover:bg-gold group-hover:text-ink">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </div>

                  {/* Treatment Title & Starting PKR Price */}
                  <h3 className="mt-5 font-heading text-xl font-extrabold tracking-tight text-ink sm:text-2xl">
                    {treatment.name}
                  </h3>

                  <div className="mt-2.5 flex items-baseline gap-2 border-b border-ink/15 pb-4">
                    <span className="numeric-tabular text-lg font-extrabold tracking-tight text-ink sm:text-xl">
                      {treatment.startingPrice}
                    </span>
                  </div>

                  {/* Concise Description */}
                  <p className="mt-4 text-sm leading-relaxed text-ink-2/85">
                    {treatment.shortDesc}
                  </p>
                </div>

                {/* Card Footer CTA */}
                <div className="mt-6 pt-2">
                  <a
                    href={`/?treatment=${encodeURIComponent(treatment.name)}#book`}
                    onClick={(event) => handleSelectTreatment(event, treatment)}
                    className="inline-flex w-full items-center justify-between rounded-full border-2 border-ink bg-gold px-5 py-2.5 font-heading text-xs font-bold tracking-[0.12em] text-ink uppercase shadow-hard-sm transition-all duration-200 hover:bg-gold-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
                  >
                    <span>BOOK THIS</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Desktop Scroll Progress Track */}
      <div className="mx-auto mt-4 hidden w-full max-w-7xl px-5 sm:px-6 md:block lg:px-8">
        <div className="flex items-center justify-between gap-6">
          <div className="h-1 flex-1 overflow-hidden rounded-full bg-cream/15">
            <div
              ref={progressRef}
              style={{ transform: "scaleX(0)" }}
              className="h-full w-full origin-left rounded-full bg-gradient-to-r from-gold via-gold-soft to-gold-bright"
            />
          </div>
          <span className="numeric-tabular shrink-0 text-[11px] font-semibold tracking-[0.18em] text-gold-soft/80 uppercase">
            01 — 12 Treatments
          </span>
        </div>
      </div>
    </section>
  );
}
