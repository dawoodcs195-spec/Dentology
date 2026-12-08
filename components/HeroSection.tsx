"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ArrowRight, Clock, GraduationCap, ShieldCheck } from "lucide-react";
import { CLINIC_CONFIG } from "@/config/clinic";

const TRUST_ITEMS = [
  {
    icon: GraduationCap,
    label: "3 Assistant Professors",
  },
  {
    icon: ShieldCheck,
    label: "Class-B Sterilization",
  },
  {
    icon: Clock,
    label: "Mon–Sat 5:00–8:30 PM",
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
      className="paper-grain relative overflow-x-clip bg-ink pt-28 pb-16 sm:pt-32 lg:min-h-[92vh] lg:pt-28 lg:pb-0"
    >
      {/* Hidden SVG clipPath definition for the organic right-side wave */}
      <svg
        aria-hidden="true"
        width="0"
        height="0"
        className="pointer-events-none absolute"
      >
        <defs>
          <clipPath id="hero-wave" clipPathUnits="objectBoundingBox">
            <path d="M 0.14,0 C 0.04,0.22 0.21,0.45 0.10,0.69 C 0.03,0.85 0.10,0.94 0.06,1 L 1,1 L 1,0 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* Subtle warm ambient gold glow behind the editorial column */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-gold/10 blur-3xl"
      />

      {/* 43% / 57% Asymmetric Split on Desktop, Clean Vertical Stack on Mobile */}
      <div className="relative mx-auto grid w-full max-w-[1600px] grid-cols-1 items-center gap-10 lg:min-h-[calc(92vh-7rem)] lg:grid-cols-[43%_57%] lg:gap-0">
        {/* Left Column (43% Desktop) */}
        <div className="relative z-10 px-5 sm:px-8 lg:py-16 lg:pr-10 lg:pl-12 xl:pl-20">
          {/* Eyebrow */}
          <div
            data-hero-fade
            className="inline-flex items-center gap-2.5 rounded-full border border-gold/30 bg-ink-2/80 px-3.5 py-1.5"
          >
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-gold"
            />
            <span className="text-[11px] font-semibold tracking-[0.18em] text-gold uppercase">
              UNIVERSITY SPECIALIST DENTAL CARE • BOARD, PESHAWAR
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
            evidence-based restorative dentistry—performed exclusively by
            university Assistant Professors in Board Bazar, Peshawar.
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

          {/* 3 Compact Clinical Trust Items */}
          <ul
            data-hero-fade
            className="mt-10 grid grid-cols-1 gap-3 border-t border-gold/20 pt-6 sm:grid-cols-3 sm:gap-4"
          >
            {TRUST_ITEMS.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold/35 bg-ink-2 text-gold">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="text-xs font-medium leading-snug text-cream/90">
                  {label}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Column (57% Desktop: Organic SVG Wave-Clipped Photo | Mobile: Rounded Card) */}
        <div className="relative px-5 sm:px-8 lg:h-full lg:min-h-[640px] lg:px-0">
          {/* Desktop Organic Wave-Clipped Container */}
          <div
            data-wipe
            className="relative hidden h-full min-h-[640px] w-full lg:block"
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
                  alt={`${CLINIC_CONFIG.name} treatment suite with Class-B sterilization in Board Bazar, Peshawar`}
                  fill
                  priority
                  sizes="57vw"
                  onError={() => setHeroImageError(true)}
                  className="object-cover object-center will-change-transform"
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

              {/* Subtle obsidian gradient scrim for contrast & seamless blend */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/15 to-ink/30"
              />
            </div>

            {/* Double Gold SVG Stroke Trace Matching #hero-wave */}
            <svg
              aria-hidden="true"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
            >
              {/* Soft Gold Parallel Outer Ribbon */}
              <path
                d="M 11.4,0 C 1.4,22 18.4,45 7.4,69 C 0.4,85 7.4,94 3.4,100"
                fill="none"
                stroke="var(--color-gold-soft)"
                strokeWidth="1.75"
                strokeOpacity="0.7"
                vectorEffect="non-scaling-stroke"
              />
              {/* Primary Gold Wave Edge */}
              <path
                d="M 14,0 C 4,22 21,45 10,69 C 3,85 10,94 6,100"
                fill="none"
                stroke="var(--color-gold)"
                strokeWidth="3.5"
                vectorEffect="non-scaling-stroke"
              />
            </svg>

            {/* Floating Editorial Clinic Location Tag */}
            <div className="pointer-events-none absolute right-6 bottom-7 z-20 rounded-2xl border border-gold/40 bg-ink/85 px-4 py-3 backdrop-blur-md shadow-hard-gold-sm">
              <p className="text-[10px] font-semibold tracking-[0.2em] text-gold uppercase">
                Arbab Plaza • Board Bazar
              </p>
              <p className="mt-0.5 text-xs font-medium text-cream/90">
                Flat No. 6-B, near Taroon Wedding Hall
              </p>
            </div>
          </div>

          {/* Mobile Stacked Rounded Photo Card */}
          <div
            data-wipe
            className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border-2 border-gold bg-ink-2 shadow-hard-gold-sm lg:hidden"
          >
            {!heroImageError ? (
              <Image
                data-wipe-img
                src={CLINIC_CONFIG.images.hero}
                alt={`${CLINIC_CONFIG.name} treatment suite with Class-B sterilization in Board Bazar, Peshawar`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 57vw"
                onError={() => setHeroImageError(true)}
                className="object-cover object-center will-change-transform"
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
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent"
            />
            <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between gap-2 rounded-xl border border-gold/35 bg-ink/85 px-3.5 py-2.5 backdrop-blur-md">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.18em] text-gold uppercase">
                  Board Bazar, Peshawar
                </p>
                <p className="text-xs text-cream/90">
                  Arbab Plaza • Near Taroon Wedding Hall
                </p>
              </div>
              <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-gold" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
