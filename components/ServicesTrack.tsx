"use client";

import { useEffect, useRef, useState } from "react";
import {
  Activity,
  ArrowRight,
  Award,
  ChevronUp,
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
import { useBookingModal } from "@/components/BookingModalContext";
import { MaskedHeading } from "@/components/MotionReveal";
import ShimmerImage from "@/components/ShimmerImage";
import {
  CLINIC_CONFIG,
  type TreatmentCategory,
} from "@/config/clinic";
import {
  animateStaggerReveal,
  gsap,
  prefersReducedMotion,
  registerMotionPlugins,
  ScrollTrigger,
} from "@/lib/animations";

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

const INITIAL_MOBILE_COUNT = 6;

export default function ServicesTrack() {
  const { openBookingModal } = useBookingModal();
  const sectionRef = useRef<HTMLElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const mobileGridRef = useRef<HTMLDivElement | null>(null);
  const toggleBtnRef = useRef<HTMLButtonElement | null>(null);
  const shouldScrollToToggleRef = useRef(false);

  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [showAllMobile, setShowAllMobile] = useState(false);

  useEffect(() => {
    registerMotionPlugins();

    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!section || !viewport || !track) return;

    const reducedMotion = prefersReducedMotion();
    const mm = gsap.matchMedia();

    // Desktop (>= 1024px): preserve pinned vertical-to-horizontal GSAP scroll track untouched
    mm.add("(min-width: 1024px)", () => {
      let entranceTween: gsap.core.Tween | null = null;

      if (!reducedMotion) {
        const initialCards = section.querySelectorAll(
          '[data-service-card-reveal="true"]'
        );
        if (initialCards.length) {
          entranceTween = animateStaggerReveal(initialCards, {
            trigger: viewport,
            y: 40,
            duration: 0.8,
            stagger: 0.08,
            start: "top 86%",
          });
        }
      }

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
          scrub: reducedMotion ? true : 0.85,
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
        entranceTween?.scrollTrigger?.kill();
        entranceTween?.kill();
        tween.scrollTrigger?.kill();
        tween.kill();
        gsap.set(track, { clearProps: "transform" });
        if (progressRef.current) {
          progressRef.current.style.transform = "scaleX(0)";
        }
      };
    });

    // Mobile / Tablet (< 1024px): zero pinning or horizontal scroll-jacking, subtle grid entrance only
    mm.add("(max-width: 1023px)", () => {
      if (reducedMotion || !mobileGridRef.current) return;

      const mobileCards = mobileGridRef.current.querySelectorAll(
        '[data-mobile-service-card="true"]'
      );
      if (!mobileCards.length) return;

      const mobileTween = animateStaggerReveal(mobileCards, {
        trigger: mobileGridRef.current,
        y: 30,
        duration: 0.7,
        stagger: 0.07,
        start: "top 86%",
      });

      return () => {
        mobileTween.scrollTrigger?.kill();
        mobileTween.kill();
      };
    });

    const refreshRaf = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      window.cancelAnimationFrame(refreshRaf);
      mm.revert();
    };
  }, []);

  // Recalculate downstream ScrollTrigger offsets whenever mobile grid expands/collapses,
  // then smoothly center the toggle button in view when collapsing back to 6 cards
  useEffect(() => {
    const rafId = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      if (shouldScrollToToggleRef.current) {
        shouldScrollToToggleRef.current = false;
        toggleBtnRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      }
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [showAllMobile]);

  const handleSelectTreatment = (treatmentName: string) => {
    openBookingModal({ serviceTitle: treatmentName });
  };

  const handleToggleMobileTreatments = () => {
    if (showAllMobile) {
      shouldScrollToToggleRef.current = true;
      setShowAllMobile(false);
    } else {
      shouldScrollToToggleRef.current = false;
      setShowAllMobile(true);
    }
  };

  const mobileTreatments = showAllMobile
    ? CLINIC_CONFIG.treatments
    : CLINIC_CONFIG.treatments.slice(0, INITIAL_MOBILE_COUNT);

  return (
    <section
      ref={sectionRef}
      id="services"
      aria-labelledby="services-heading"
      className="paper-grain relative overflow-hidden bg-ink py-20 lg:flex lg:min-h-screen lg:flex-col lg:justify-center lg:py-14"
    >
      {/* Section Header */}
      <div className="relative z-10 mx-auto mb-10 w-full max-w-3xl px-5 text-center sm:px-6 md:mb-12 lg:px-8">
        <MaskedHeading
          as="h2"
          id="services-heading"
          className="font-heading text-3xl font-extrabold tracking-tight text-cream sm:text-4xl lg:text-[2.85rem] lg:leading-[1.1]"
          lines={[
            "Transparent Treatments &",
            <span
              key="starting-estimates"
              className="font-editorial font-normal text-gold-soft"
            >
              Starting Estimates
            </span>,
          ]}
        />
      </div>

      {/* Mobile / Tablet 2-Column Grid View (< 1024px) */}
      <div className="relative z-10 block lg:hidden">
        <div
          ref={mobileGridRef}
          className="mx-auto grid max-w-3xl grid-cols-2 gap-3.5 px-4 sm:gap-5 sm:px-6"
        >
          {mobileTreatments.map((treatment, index) => {
            const Icon = TREATMENT_ICONS[treatment.slug] ?? Sparkles;
            const imageFailed = Boolean(failedImages[treatment.slug]);

            return (
              <div
                key={treatment.slug}
                data-mobile-service-card={
                  index < INITIAL_MOBILE_COUNT ? "true" : undefined
                }
                className="flex will-change-transform"
              >
                <article className="group flex w-full flex-col items-center rounded-2xl border-2 border-ink/80 bg-cream p-3.5 text-center text-ink shadow-hard-sm transition-transform duration-200 hover:-translate-y-0.5 sm:p-5">
                  <h3 className="font-serif text-base leading-tight font-bold text-ink sm:text-lg">
                    {treatment.name}
                  </h3>

                  <p className="numeric-tabular mt-1 text-xs font-bold text-ink/90">
                    {treatment.startingPrice}
                  </p>

                  <div className="my-3 flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-gold/20 sm:h-24 sm:w-24">
                    {!imageFailed ? (
                      <ShimmerImage
                        src={treatment.imagePath}
                        alt={`${treatment.name} 3D clinical illustration`}
                        variant="light"
                        shimmerClassName="rounded-full"
                        width={88}
                        height={88}
                        loading="lazy"
                        decoding="async"
                        quality={90}
                        onError={() =>
                          setFailedImages((prev) => ({
                            ...prev,
                            [treatment.slug]: true,
                          }))
                        }
                        className="h-[68px] w-[68px] object-contain drop-shadow-sm group-hover:scale-105 sm:h-[82px] sm:w-[82px]"
                      />
                    ) : (
                      <span className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-ink bg-ink text-gold">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                    )}
                  </div>

                  <p className="mb-3 line-clamp-3 text-[11px] leading-relaxed text-ink/75 sm:text-xs">
                    {treatment.shortDesc}
                  </p>

                  <button
                    type="button"
                    onClick={() => handleSelectTreatment(treatment.name)}
                    className="mt-auto inline-flex cursor-pointer items-center justify-center gap-1 pt-1 text-[11px] font-bold tracking-wider text-ink uppercase transition-colors hover:text-gold-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
                  >
                    <span>BOOK THIS</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </article>
              </div>
            );
          })}
        </div>

        {/* Mobile Expand / Collapse Toggle */}
        <div className="mt-8 flex justify-center px-4">
          <button
            ref={toggleBtnRef}
            type="button"
            onClick={handleToggleMobileTreatments}
            aria-expanded={showAllMobile}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-ink bg-gold px-6 py-3 font-heading text-xs font-bold tracking-[0.12em] text-ink uppercase shadow-hard-sm transition-all duration-200 hover:bg-gold-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            {showAllMobile ? (
              <>
                <span>SHOW LESS</span>
                <ChevronUp className="h-4 w-4" aria-hidden="true" />
              </>
            ) : (
              <>
                <span>
                  VIEW ALL {CLINIC_CONFIG.treatments.length} TREATMENTS
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </button>
        </div>
      </div>

      {/* Desktop Pinned Horizontal Scroll Track (>= 1024px — 100% Untouched) */}
      <div className="hidden lg:block">
        <div
          ref={viewportRef}
          className="relative z-10 w-full overflow-hidden"
        >
          <div
            ref={trackRef}
            className="flex w-max items-stretch gap-7 px-16 pt-3 pb-7 will-change-transform xl:px-24"
          >
            {CLINIC_CONFIG.treatments.map((treatment, index) => {
              const Icon = TREATMENT_ICONS[treatment.slug] ?? Sparkles;
              const isEven = index % 2 === 0;
              const tiltClass = isEven ? "-rotate-1" : "rotate-1";
              const numberLabel = String(index + 1).padStart(2, "0");
              const imageFailed = Boolean(failedImages[treatment.slug]);

              return (
                <div
                  key={treatment.slug}
                  data-service-card-reveal={index < 5 ? "true" : undefined}
                  className="flex shrink-0 snap-center"
                >
                  <article
                    className={`group relative flex w-[360px] flex-col justify-between rounded-2xl border-2 border-ink bg-cream p-6 text-ink shadow-hard-gold-sm transition-all duration-300 ease-out hover:z-10 hover:rotate-0 hover:-translate-y-1.5 ${tiltClass}`}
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
                      <div className="mx-auto mt-4 mb-4 flex h-36 w-36 items-center justify-center rounded-full bg-gold/15">
                        {!imageFailed ? (
                          <ShimmerImage
                            src={treatment.imagePath}
                            alt={`${treatment.name} 3D clinical illustration`}
                            variant="light"
                            shimmerClassName="rounded-full"
                            width={130}
                            height={130}
                            loading="lazy"
                            decoding="async"
                            quality={90}
                            onError={() =>
                              setFailedImages((prev) => ({
                                ...prev,
                                [treatment.slug]: true,
                              }))
                            }
                            className="h-[130px] w-[130px] object-contain drop-shadow-md group-hover:scale-110"
                          />
                        ) : (
                          <span className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-ink bg-ink text-gold transition-transform duration-300 group-hover:scale-110">
                            <Icon className="h-7 w-7" aria-hidden="true" />
                          </span>
                        )}
                      </div>

                      {/* Treatment Title & Starting PKR Price */}
                      <h3 className="font-heading text-2xl font-extrabold tracking-tight text-ink">
                        {treatment.name}
                      </h3>

                      <div className="mt-2 flex items-baseline gap-2 border-b border-ink/15 pb-3.5">
                        <span className="numeric-tabular text-xl font-extrabold tracking-tight text-ink">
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
                      <button
                        type="button"
                        onClick={() => handleSelectTreatment(treatment.name)}
                        className="inline-flex w-full cursor-pointer items-center justify-between rounded-full border-2 border-ink bg-gold px-5 py-2.5 font-heading text-xs font-bold tracking-[0.12em] text-ink uppercase shadow-hard-sm transition-all duration-200 hover:bg-gold-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
                      >
                        <span>BOOK THIS</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </div>

        {/* Desktop Scroll Progress Track */}
        <div className="relative z-10 mx-auto mt-3 w-full max-w-7xl px-8">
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
      </div>
    </section>
  );
}
