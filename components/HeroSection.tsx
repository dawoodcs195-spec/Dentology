"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ArrowRight, Clock, GraduationCap, ShieldCheck } from "lucide-react";
import { CLINIC_CONFIG } from "@/config/clinic";

const TRUST_ITEMS = [
  {
    icon: GraduationCap,
    line1: "3 Assistant",
    line2: "Professors",
  },
  {
    icon: ShieldCheck,
    line1: "Class-B",
    line2: "Sterilization",
  },
  {
    icon: Clock,
    line1: "Mon–Sat",
    line2: "5:00–8:30 PM",
  },
] as const;

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [heroImageError, setHeroImageError] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      // Masked line-by-line editorial H1 reveal: translateY(115%) rotate(2deg) inside overflow: clip
      tl.from("[data-hero-line]", {
        yPercent: 115,
        rotate: 2,
        duration: 0.95,
        stagger: 0.14,
      })
        .from(
          "[data-hero-fade]",
          {
            y: 22,
            opacity: 0,
            duration: 0.75,
            stagger: 0.1,
            ease: "power3.out",
          },
          "-=0.55"
        )
        // Right wave photo container entrance wipe animation
        .fromTo(
          "[data-wipe]",
          {
            clipPath: "inset(0% 0% 0% 100%)",
          },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.15,
            ease: "power3.inOut",
          },
          0.1
        )
        .from(
          "[data-wipe-img]",
          {
            scale: 1.09,
            duration: 1.35,
            ease: "power3.out",
            clearProps: "transform",
          },
          0.15
        );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Dentology Dental Clinic hero introduction"
      className="paper-grain relative overflow-x-clip bg-ink pt-28 pb-16 sm:pt-32 lg:min-h-[92vh] lg:pt-24 lg:pb-6"
    >
      {/* Hidden SVG clipPath definition for the sweeping diagonal S-curve */}
      <svg
        aria-hidden="true"
        width="0"
        height="0"
        className="pointer-events-none absolute"
      >
        <defs>
          <clipPath id="hero-wave" clipPathUnits="objectBoundingBox">
            <path d="M 0.28 0 C 0.15 0.16, 0.02 0.30, 0.035 0.45 C 0.05 0.59, 0.15 0.64, 0.13 0.765 C 0.11 0.88, 0.045 0.95, 0.015 1 L 1 1 L 1 0 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* Subtle warm ambient gold glow behind the editorial column */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-gold/10 blur-3xl"
      />

      {/* 42% / 58% Asymmetric Split on Desktop, Clean Vertical Stack on Mobile */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1600px] flex-col gap-10 lg:min-h-[calc(92vh-7.5rem)] lg:flex-row lg:items-center lg:gap-0">
        {/* Left Column (42% Desktop) */}
        <div className="relative z-10 px-5 sm:px-8 lg:w-[42%] lg:shrink-0 lg:py-12 lg:pr-8 lg:pl-12 xl:pl-20">
          {/* Clean Borderless Editorial Eyebrow */}
          <div data-hero-fade className="inline-flex items-center gap-3.5">
            <span aria-hidden="true" className="h-[1px] w-10 bg-cream/60" />
            <span className="text-xs font-medium tracking-[0.22em] text-cream/90 uppercase">
              SPECIALIST DENTAL CARE
            </span>
          </div>

          {/* Editorial H1 with masked overflow-clip lines */}
          <h1 className="mt-6 font-heading text-[2.65rem] leading-[1.03] font-extrabold tracking-tight text-cream sm:text-6xl lg:text-[3.5rem] xl:text-[4.25rem]">
            <span className="block overflow-clip pb-1">
              <span data-hero-line className="block will-change-transform">
                Precision Dentistry.
              </span>
            </span>
            <span className="block overflow-clip pb-2">
              <span
                data-hero-line
                className="font-editorial block font-normal text-gold-soft will-change-transform"
              >
                Brighter Smiles.
              </span>
            </span>
          </h1>

          {/* Subheadline */}
          <p
            data-hero-fade
            className="mt-5 max-w-xl text-base leading-relaxed text-cream/80 sm:text-lg"
          >
            Painless dental implants, oral surgery, bespoke cosmetics, and
            evidence-based restorative dentistry.
          </p>

          {/* Dual CTAs */}
          <div
            data-hero-fade
            className="mt-8 flex flex-wrap items-center gap-3.5 sm:gap-4"
          >
            <a
              href="#book"
              className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-gold px-7 py-3.5 font-heading text-sm font-bold tracking-wide text-ink shadow-hard-sm transition-all duration-200 hover:scale-[1.03] hover:bg-gold-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-bright"
            >
              <span>BOOK NOW</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#services"
              className="inline-flex items-center gap-2 rounded-full border border-cream/55 bg-transparent px-6 py-3.5 font-heading text-sm font-semibold tracking-wide text-cream transition-all duration-200 hover:border-gold hover:bg-gold/10 hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <span>ALL TREATMENTS</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          {/* 3 Editorial Clinical Trust Items */}
          <ul
            data-hero-fade
            className="mt-10 flex flex-col divide-y divide-cream/20 pt-2 sm:flex-row sm:items-center sm:divide-x sm:divide-y-0"
          >
            {TRUST_ITEMS.map(({ icon: Icon, line1, line2 }, idx) => (
              <li
                key={line1}
                className={`flex items-center gap-3 py-3 sm:py-0.5 ${
                  idx === 0
                    ? "sm:pr-5 sm:pl-0"
                    : idx === TRUST_ITEMS.length - 1
                      ? "sm:pl-5 sm:pr-0"
                      : "sm:px-5"
                }`}
              >
                <Icon
                  className="h-7 w-7 shrink-0 text-cream/90"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span className="numeric-tabular flex flex-col text-xs font-medium leading-snug text-cream/90">
                  <span className="whitespace-nowrap">{line1}</span>
                  <span className="whitespace-nowrap">{line2}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Column (58% Desktop: Sweeping Diagonal S-Curve Photo | Mobile: 4:3 Rounded Card) */}
        <div className="relative px-5 sm:px-8 lg:flex lg:w-[58%] lg:shrink-0 lg:items-center lg:px-0">
          {/* Desktop Organic Wave-Clipped Container matched to 4:3 so full clinic room shows */}
          <div
            data-wipe
            className="relative hidden aspect-[4/3] w-full lg:block"
          >
            {/* Clipped Photo */}
            <div
              style={{ clipPath: "url(#hero-wave)" }}
              className="relative h-full w-full overflow-hidden bg-gradient-to-br from-ink-2 via-ink to-[#2a2212]"
            >
              {!heroImageError ? (
                <Image
                  data-wipe-img
                  src={CLINIC_CONFIG.images.hero}
                  alt={`${CLINIC_CONFIG.name} treatment suite in Board Bazar, Peshawar`}
                  fill
                  priority
                  sizes="58vw"
                  onError={() => setHeroImageError(true)}
                  className="object-cover object-center"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-ink-2 via-ink to-gold/20 p-12">
                  <div className="text-center">
                    <p className="text-xs font-semibold tracking-[0.25em] text-gold uppercase">
                      {CLINIC_CONFIG.name}
                    </p>
                    <p className="mt-2 font-editorial text-3xl text-gold-soft">
                      Arbab Plaza, Board Bazar
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Bold Gold Ribbon + Thin Parallel Outer Contour Line Matching #hero-wave */}
            <svg
              aria-hidden="true"
              viewBox="0 0 1000 1000"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 z-20 h-full w-full overflow-visible"
            >
              {/* Primary Bold Gold Ribbon (hugs exact photo edge) */}
              <path
                d="M 280 0 C 150 160, 20 300, 35 450 C 50 590, 150 640, 130 765 C 110 880, 45 950, 15 1000"
                fill="none"
                stroke="var(--color-gold)"
                strokeWidth="15"
                vectorEffect="non-scaling-stroke"
              />
              {/* Parallel Outer Gold Hairline */}
              <path
                d="M 262 0 C 132 160, 2 300, 17 450 C 32 590, 132 640, 112 765 C 92 880, 27 950, -3 1000"
                fill="none"
                stroke="var(--color-gold-soft)"
                strokeOpacity="0.5"
                strokeWidth="2"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </div>

          {/* Mobile Stacked Full 4:3 Rounded Photo Card */}
          <div
            data-wipe
            className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border-[3px] border-gold bg-ink-2 shadow-hard-gold-sm lg:hidden"
          >
            {!heroImageError ? (
              <Image
                data-wipe-img
                src={CLINIC_CONFIG.images.hero}
                alt={`${CLINIC_CONFIG.name} treatment suite in Board Bazar, Peshawar`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 57vw"
                onError={() => setHeroImageError(true)}
                className="object-cover object-center"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-ink-2 via-ink to-gold/20 p-6 text-center">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.2em] text-gold uppercase">
                    {CLINIC_CONFIG.name}
                  </p>
                  <p className="mt-1 font-editorial text-2xl text-gold-soft">
                    Arbab Plaza, Board Bazar
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
