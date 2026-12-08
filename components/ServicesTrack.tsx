"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import Image from "next/image";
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
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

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
      className="paper-grain relative overflow-hidden bg-ink py-20 md:flex md:min-h-screen md:flex-col md:justify-center md:py-14"
    >
      {/* Section Header */}
      <div className="relative z-10 mx-auto mb-10 w-full max-w-3xl px-5 text-center sm:px-6 md:mb-12 lg:px-8">
        <h2
          id="services-heading"
          className="font-heading text-3xl font-extrabold tracking-tight text-cream sm:text-4xl lg:text-[2.85rem] lg:leading-[1.1]"
        >
          Transparent Treatments &amp;{" "}
          <span className="font-editorial font-normal text-gold-soft">
            Starting Estimates
          </span>
        </h2>
      </div>

      {/* Horizontal Cards Viewport (Pinned GSAP on md+, Native Snap Swipe on < md) */}
      <div
        ref={viewportRef}
        className="relative z-10 w-full overflow-x-auto snap-x snap-mandatory no-scrollbar md:overflow-hidden"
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
            const imageFailed = Boolean(failedImages[treatment.slug]);

            return (
              <article
                key={treatment.slug}
                className={`group relative flex w-[82vw] max-w-[330px] shrink-0 snap-center flex-col justify-between rounded-2xl border-2 border-ink bg-cream p-5 text-ink shadow-hard-gold-sm transition-all duration-300 ease-out hover:z-10 hover:rotate-0 hover:-translate-y-1.5 sm:p-6 md:w-[340px] lg:w-[360px] ${tiltClass}`}
              >
                <div>
                  {/* Card Top Row: Category Pill + Treatment Index */}
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-bold tracking-[0.14em] uppercase ${CATEGORY_BADGE_STYLES[treatment.category]}`}
                    >
                      {treatment.category}
                    </span>
                    <span className="numeric-tabular text-xs font-bold tracking-widest text-ink/45">
                      {numberLabel}
                    </span>
                  </div>

                  {/* 3D Treatment Illustration Centered Over Warm Gold Circle */}
                  <div className="mx-auto mt-4 mb-4 flex h-32 w-32 items-center justify-center rounded-full bg-gold/15 md:h-36 md:w-36">
                    {!imageFailed ? (
                      <Image
                        src={treatment.imagePath}
                        alt={`${treatment.name} 3D clinical illustration`}
                        width={130}
                        height={130}
                        onError={() =>
                          setFailedImages((prev) => ({
                            ...prev,
                            [treatment.slug]: true,
                          }))
                        }
                        className="h-[116px] w-[116px] object-contain drop-shadow-md transition-transform duration-300 group-hover:scale-110 md:h-[130px] md:w-[130px]"
                      />
                    ) : (
                      <span className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-ink bg-ink text-gold transition-transform duration-300 group-hover:scale-110">
                        <Icon className="h-7 w-7" aria-hidden="true" />
                      </span>
                    )}
                  </div>

                  {/* Treatment Title & Starting PKR Price */}
                  <h3 className="font-heading text-xl font-extrabold tracking-tight text-ink sm:text-2xl">
                    {treatment.name}
                  </h3>

                  <div className="mt-2 flex items-baseline gap-2 border-b border-ink/15 pb-3.5">
                    <span className="numeric-tabular text-lg font-extrabold tracking-tight text-ink sm:text-xl">
                      {treatment.startingPrice}
                    </span>
                  </div>

                  {/* Concise Description */}
                  <p className="mt-3.5 text-sm leading-relaxed text-ink-2/85">
                    {treatment.shortDesc}
                  </p>
                </div>

                {/* Card Footer CTA */}
                <div className="mt-5 pt-2">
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
      <div className="relative z-10 mx-auto mt-3 hidden w-full max-w-7xl px-5 sm:px-6 md:block lg:px-8">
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
