"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Clock, GraduationCap, ShieldCheck } from "lucide-react";
import { useBookingModal } from "@/components/BookingModalContext";
import ShimmerImage from "@/components/ShimmerImage";
import { CLINIC_CONFIG } from "@/config/clinic";
import {
  gsap,
  prefersReducedMotion,
  registerMotionPlugins,
} from "@/lib/animations";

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
  const { openBookingModal } = useBookingModal();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [heroImageError, setHeroImageError] = useState(false);

  useEffect(() => {
    registerMotionPlugins();

    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // Clinic Photo container entrance: opacity 0 -> 1, scale 1.07 -> 1
      tl.fromTo(
        "[data-hero-photo]",
        { opacity: 0, scale: 1.07 },
        {
          opacity: 1,
          scale: 1,
          duration: 1.15,
          clearProps: "transform",
        },
        0
      );

      // Gold S-curve ribbon sweep along the desktop wave edge
      const ribbonPaths = section.querySelectorAll<SVGPathElement>(
        "[data-hero-ribbon]"
      );
      ribbonPaths.forEach((path, idx) => {
        const length = path.getTotalLength();
        if (length <= 0) return;
        tl.fromTo(
          path,
          {
            strokeDasharray: length,
            strokeDashoffset: length,
            opacity: 0.25,
          },
          {
            strokeDashoffset: 0,
            opacity: 1,
            duration: 1.15,
            ease: "power3.out",
            clearProps: "strokeDasharray,strokeDashoffset,opacity",
          },
          0.06 + idx * 0.09
        );
      });

      // Editorial Stack — staggered 0.09s apart
      tl.fromTo(
        "[data-hero-eyebrow]",
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.78,
          clearProps: "transform",
        },
        0.05
      )
        .fromTo(
          "[data-hero-line]",
          { yPercent: 105, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.09,
            clearProps: "transform",
          },
          0.14
        )
        .fromTo(
          "[data-hero-sub]",
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.78,
            clearProps: "transform",
          },
          0.32
        )
        .fromTo(
          "[data-hero-cta]",
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.09,
            clearProps: "transform",
          },
          0.41
        )
        .fromTo(
          "[data-hero-trust]",
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.72,
            stagger: 0.09,
            clearProps: "transform",
          },
          0.59
        );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      aria-label="Dentology Dental Clinic hero introduction"
      className="paper-grain relative overflow-x-clip bg-ink pt-9 pb-0 lg:min-h-[92vh] lg:pt-24 lg:pb-6"
    >
      {/* Hidden SVG clipPath definition for the sweeping diagonal S-curve (Desktop) */}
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

      {/* Subtle warm ambient gold glow behind the desktop editorial column */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 hidden h-96 w-96 rounded-full bg-gold/10 blur-3xl lg:block"
      />

      {/* Mobile / Tablet Full-Width Top Clinic Photo (< lg, directly below h-9 ticker bar) */}
      <div className="relative h-[44vh] min-h-[330px] max-h-[410px] w-full overflow-hidden bg-ink-2 lg:hidden">
        <div
          data-hero-photo
          className="relative h-full w-full will-change-transform"
        >
          {!heroImageError ? (
            <ShimmerImage
              src={CLINIC_CONFIG.images.hero}
              alt={`${CLINIC_CONFIG.name} treatment suite in Board Bazar, Peshawar`}
              variant="light"
              fill
              priority
              quality={90}
              sizes="100vw"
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

        {/* Subtle top gradient so floating logo pill & circular menu button stay crisp */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-black/40 via-transparent to-transparent"
        />
      </div>

      {/* 42% / 58% Asymmetric Split on Desktop | Overlapping Dark Textured Sheet on Mobile */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1600px] flex-col lg:min-h-[calc(92vh-7.5rem)] lg:flex-row lg:items-center lg:gap-0">
        {/* Left Editorial Column (Mobile: Overlapping Rounded Dark Textured Sheet | Desktop: 42% Column) */}
        <div className="paper-grain relative z-10 -mt-7 flex flex-col items-center rounded-t-[28px] px-6 pt-8 pb-16 text-center shadow-[0_-12px_30px_rgba(0,0,0,0.45)] lg:mt-0 lg:w-[42%] lg:shrink-0 lg:items-start lg:rounded-none lg:bg-transparent lg:py-12 lg:pr-8 lg:pl-12 lg:text-left lg:shadow-none lg:before:hidden xl:pl-20">
          {/* Clean Borderless Editorial Eyebrow (Flanked both sides on < lg, left line only on lg:) */}
          <div
            data-hero-eyebrow
            className="inline-flex items-center gap-3 lg:gap-3.5"
          >
            <span
              aria-hidden="true"
              className="h-[1px] w-8 bg-cream/50 lg:w-10 lg:bg-cream/60"
            />
            <span className="text-[11px] font-medium tracking-[0.22em] text-cream/90 uppercase sm:text-xs">
              SPECIALIST DENTAL CARE
            </span>
            <span
              aria-hidden="true"
              className="h-[1px] w-8 bg-cream/50 lg:hidden"
            />
          </div>

          {/* Editorial H1 with masked overflow-hidden lines */}
          <h1 className="mt-5 text-center font-heading text-[2.6rem] leading-[1.06] font-extrabold tracking-tight text-cream sm:text-5xl lg:mt-6 lg:text-left lg:text-[3.5rem] lg:leading-[1.03] xl:text-[4.25rem]">
            <span className="block overflow-hidden pb-1">
              <span data-hero-line className="block will-change-transform">
                Precision Dentistry.
              </span>
            </span>
            <span className="block overflow-hidden pb-2">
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
            data-hero-sub
            className="mt-4 max-w-md text-center text-[15px] leading-relaxed text-cream/80 sm:text-base lg:mt-5 lg:max-w-xl lg:text-left lg:text-lg"
          >
            Painless dental implants, oral surgery, bespoke cosmetics, and
            evidence-based restorative dentistry.
          </p>

          {/* Dual CTAs (Mobile: Full-width stacked pills | Desktop: Side-by-side row) */}
          <div className="mx-auto mt-7 flex w-full max-w-md flex-col gap-3.5 lg:mx-0 lg:mt-8 lg:w-auto lg:max-w-none lg:flex-row lg:flex-wrap lg:items-center lg:gap-4">
            <div data-hero-cta className="w-full lg:w-auto">
              <button
                type="button"
                onClick={() => openBookingModal()}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border-2 border-ink bg-gold px-7 py-4 font-heading text-sm font-bold tracking-wide text-ink shadow-hard-sm transition-all duration-200 hover:scale-[1.03] hover:bg-gold-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-bright lg:w-auto lg:py-3.5"
              >
                <span>BOOK NOW</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div data-hero-cta className="w-full lg:w-auto">
              <a
                href="#services"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-cream/55 bg-transparent px-6 py-4 font-heading text-sm font-semibold tracking-wide text-cream transition-all duration-200 hover:border-gold hover:bg-gold/10 hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold lg:w-auto lg:py-3.5"
              >
                <span>ALL TREATMENTS</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* 3 Editorial Clinical Trust Items (Mobile: 3-column icon-above-text | Desktop: horizontal row) */}
          <ul className="mt-8 grid w-full grid-cols-3 divide-x divide-cream/20 border-t border-cream/10 pt-6 lg:mt-10 lg:flex lg:w-auto lg:items-center lg:border-none lg:pt-2">
            {TRUST_ITEMS.map(({ icon: Icon, line1, line2 }, idx) => (
              <li
                key={line1}
                data-hero-trust
                className={`flex flex-col items-center px-2 text-center text-[11px] leading-snug lg:flex-row lg:items-center lg:py-0.5 lg:text-left lg:text-xs ${
                  idx === 0
                    ? "lg:pr-5 lg:pl-0"
                    : idx === TRUST_ITEMS.length - 1
                      ? "lg:pl-5 lg:pr-0"
                      : "lg:px-5"
                }`}
              >
                <Icon
                  className="mb-2 h-6 w-6 shrink-0 text-cream/90 lg:mr-3 lg:mb-0 lg:h-7 lg:w-7"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span className="numeric-tabular flex flex-col font-medium text-cream/90">
                  <span className="whitespace-nowrap">{line1}</span>
                  <span className="whitespace-nowrap">{line2}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Column (Desktop Only: 58% Sweeping Diagonal S-Curve Photo) */}
        <div className="relative hidden lg:flex lg:w-[58%] lg:shrink-0 lg:items-center lg:px-0">
          {/* Desktop Organic Wave-Clipped Container matched to 4:3 so full clinic room shows */}
          <div className="relative aspect-[4/3] w-full">
            {/* Clipped Photo */}
            <div
              data-hero-photo
              style={{ clipPath: "url(#hero-wave)" }}
              className="relative h-full w-full overflow-hidden bg-gradient-to-br from-ink-2 via-ink to-[#2a2212] will-change-transform"
            >
              {!heroImageError ? (
                <ShimmerImage
                  src={CLINIC_CONFIG.images.hero}
                  alt={`${CLINIC_CONFIG.name} treatment suite in Board Bazar, Peshawar`}
                  variant="light"
                  fill
                  priority
                  quality={90}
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
                data-hero-ribbon
                d="M 280 0 C 150 160, 20 300, 35 450 C 50 590, 150 640, 130 765 C 110 880, 45 950, 15 1000"
                fill="none"
                stroke="var(--color-gold)"
                strokeWidth="15"
                vectorEffect="non-scaling-stroke"
              />
              {/* Parallel Outer Gold Hairline */}
              <path
                data-hero-ribbon
                d="M 262 0 C 132 160, 2 300, 17 450 C 32 590, 132 640, 112 765 C 92 880, 27 950, -3 1000"
                fill="none"
                stroke="var(--color-gold-soft)"
                strokeOpacity="0.5"
                strokeWidth="2"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
