"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { ArrowLeft, ArrowRight, MoveHorizontal } from "lucide-react";
import { useBookingModal } from "@/components/BookingModalContext";
import InteractiveMascot from "@/components/InteractiveMascot";
import { MaskedHeading } from "@/components/MotionReveal";
import ShimmerImage from "@/components/ShimmerImage";
import {
  CLINIC_CONFIG,
  type BeforeAfterCase,
  type TreatmentCategory,
} from "@/config/clinic";
import {
  animateStaggerReveal,
  gsap,
  prefersReducedMotion,
  registerMotionPlugins,
} from "@/lib/animations";
import results3dImage from "@/public/images/results-3d.webp";

const CATEGORY_PILL_STYLES: Record<TreatmentCategory, string> = {
  Implants: "bg-ink text-gold border-ink",
  Surgery: "bg-ink-2 text-sand border-ink",
  Cosmetics: "bg-gold/30 text-ink border-gold",
  Restorative: "bg-sand text-ink border-ink/25",
};

interface CaseCardProps {
  item: BeforeAfterCase;
  index: number;
}

function CaseCard({ item, index }: CaseCardProps) {
  const [position, setPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const frameRef = useRef<HTMLDivElement | null>(null);

  const hasComparisonPair = Boolean(item.beforeImage && item.afterImage);
  const singleResultImage = item.singleImage ?? item.afterImage;

  const updatePositionFromClientX = useCallback((clientX: number) => {
    const frame = frameRef.current;
    if (!frame) return;
    const rect = frame.getBoundingClientRect();
    if (rect.width <= 0) return;

    const rawPercent = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.min(96, Math.max(4, rawPercent));
    setPosition(clamped);
  }, []);

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    event.stopPropagation();
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsDragging(true);
    updatePositionFromClientX(event.clientX);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    event.stopPropagation();
    updatePositionFromClientX(event.clientX);
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    event.stopPropagation();
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    setIsDragging(false);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      setPosition((prev) => Math.max(4, prev - 5));
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      setPosition((prev) => Math.min(96, prev + 5));
    } else if (event.key === "Home") {
      event.preventDefault();
      setPosition(4);
    } else if (event.key === "End") {
      event.preventDefault();
      setPosition(96);
    }
  };

  const caseNumber = String(index + 1).padStart(2, "0");

  return (
    <article className="group flex w-full flex-col rounded-2xl border-2 border-ink/80 bg-cream p-3.5 text-ink shadow-hard-sm transition-transform duration-300 hover:-translate-y-1 sm:p-4 lg:w-[390px] lg:rounded-3xl lg:border-ink lg:p-5">
      {hasComparisonPair && item.beforeImage && item.afterImage ? (
        /* Interactive Draggable Before / After Viewport (Cases 01–07) */
        <div
          ref={frameRef}
          role="slider"
          tabIndex={0}
          aria-label={`${item.title} — Drag to compare Before and After`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(position)}
          aria-valuetext={`${Math.round(position)}% Before visible`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onKeyDown={handleKeyDown}
          style={{ touchAction: "pan-y" }}
          className="relative h-52 w-full cursor-ew-resize select-none overflow-hidden rounded-xl border-2 border-ink bg-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:h-52 lg:aspect-[4/3.6] lg:h-auto lg:rounded-2xl"
        >
          {/* Underlying AFTER Image */}
          <ShimmerImage
            src={item.afterImage}
            alt={`${item.title} — After treatment at ${CLINIC_CONFIG.name}`}
            variant="dark"
            fill
            loading="lazy"
            decoding="async"
            quality={90}
            draggable={false}
            sizes="(max-width: 640px) 74vw, (max-width: 1024px) 44vw, 390px"
            className="pointer-events-none object-cover object-center"
          />

          {/* Clipped BEFORE Overlay */}
          <div
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
            className="pointer-events-none absolute inset-0 z-[2]"
          >
            <ShimmerImage
              src={item.beforeImage}
              alt={`${item.title} — Before treatment at ${CLINIC_CONFIG.name}`}
              variant="dark"
              fill
              loading="lazy"
              decoding="async"
              quality={90}
              draggable={false}
              sizes="(max-width: 640px) 74vw, (max-width: 1024px) 44vw, 390px"
              className="pointer-events-none object-cover object-center"
            />
          </div>

          {/* Before / After Pill Labels */}
          <span className="pointer-events-none absolute top-2.5 left-2.5 z-20 rounded-full border border-gold/50 bg-ink/85 px-2 py-0.5 text-[9px] font-bold tracking-[0.14em] text-cream uppercase backdrop-blur-sm lg:top-3 lg:left-3 lg:px-3 lg:py-1 lg:text-[10px] lg:tracking-[0.16em]">
            Before
          </span>
          <span className="pointer-events-none absolute top-2.5 right-2.5 z-20 rounded-full border border-ink bg-gold px-2 py-0.5 text-[9px] font-bold tracking-[0.14em] text-ink uppercase shadow-xs lg:top-3 lg:right-3 lg:px-3 lg:py-1 lg:text-[10px] lg:tracking-[0.16em]">
            After
          </span>

          {/* Gold Vertical Divider Line + Circular Drag Handle */}
          <div
            aria-hidden="true"
            style={{ left: `${position}%` }}
            className="pointer-events-none absolute inset-y-0 z-30 -translate-x-1/2"
          >
            <div className="h-full w-0.5 bg-gold shadow-[0_0_12px_rgba(212,175,55,0.85)]" />
            <div
              className={`absolute top-1/2 left-1/2 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-ink bg-gold text-ink shadow-hard-sm transition-transform duration-150 lg:h-11 lg:w-11 ${
                isDragging
                  ? "scale-110 bg-gold-bright"
                  : "group-hover:scale-105"
              }`}
            >
              <MoveHorizontal className="h-4 w-4 stroke-[2.25] lg:h-5 lg:w-5" />
            </div>
          </div>

          {/* Subtle Bottom Drag Hint */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex justify-center bg-gradient-to-t from-ink/75 via-ink/25 to-transparent pt-6 pb-2 lg:pt-7 lg:pb-2.5">
            <span className="whitespace-nowrap rounded-full border border-gold/35 bg-ink/75 px-2.5 py-0.5 text-[8px] font-semibold tracking-[0.14em] text-gold-soft uppercase backdrop-blur-sm lg:px-3 lg:py-0.5 lg:text-[10px] lg:tracking-[0.16em]">
              Drag to compare
            </span>
          </div>
        </div>
      ) : (
        /* Single Full-Frame Clinical Result Photo (Case 08) */
        <div className="relative h-52 w-full overflow-hidden rounded-xl border-2 border-ink bg-ink sm:h-52 lg:aspect-[4/3.6] lg:h-auto lg:rounded-2xl">
          {singleResultImage && (
            <ShimmerImage
              src={singleResultImage}
              alt={`${item.title} — Clinical result at ${CLINIC_CONFIG.name}`}
              variant="dark"
              fill
              loading="lazy"
              decoding="async"
              quality={90}
              sizes="(max-width: 640px) 74vw, (max-width: 1024px) 44vw, 390px"
              className="object-cover object-center group-hover:scale-[1.03]"
            />
          )}

          <span className="pointer-events-none absolute top-2.5 right-2.5 z-20 rounded-full border border-ink bg-gold px-2 py-0.5 text-[9px] font-bold tracking-[0.14em] text-ink uppercase shadow-xs lg:top-3 lg:right-3 lg:px-3 lg:py-1 lg:text-[10px] lg:tracking-[0.16em]">
            Final Result
          </span>
        </div>
      )}

      {/* Case Caption & Metadata */}
      <div className="mt-3 flex flex-1 flex-col px-0.5 lg:mt-4 lg:px-1">
        <div className="flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[9px] font-bold tracking-[0.14em] uppercase lg:px-3 lg:py-0.5 lg:text-[10px] ${CATEGORY_PILL_STYLES[item.category]}`}
          >
            {item.category}
          </span>
          <span className="numeric-tabular text-[9px] font-bold tracking-widest text-ink/45 lg:text-xs">
            CASE {caseNumber}
          </span>
        </div>

        <h3 className="mt-2 font-serif text-lg leading-snug font-bold tracking-tight text-ink sm:text-lg lg:mt-2.5 lg:font-heading lg:text-xl lg:font-extrabold">
          {item.title}
        </h3>

        <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-ink-2/85 sm:text-xs lg:line-clamp-none lg:text-sm">
          {item.caption}
        </p>
      </div>
    </article>
  );
}

export default function BeforeAfterSection() {
  const { openBookingModal } = useBookingModal();
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  useEffect(() => {
    registerMotionPlugins();

    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const ctaItems = section.querySelectorAll("[data-results-cta]");
      if (ctaItems.length) {
        animateStaggerReveal(ctaItems, {
          trigger: section,
          y: 22,
          duration: 0.72,
          stagger: 0.1,
          delay: 0.14,
          start: "top 84%",
        });
      }

      const cards = track.querySelectorAll("[data-case-card]");
      if (cards.length) {
        animateStaggerReveal(cards, {
          trigger: track,
          y: 44,
          duration: 0.8,
          stagger: 0.1,
          start: "top 86%",
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  const syncScrollState = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    const current = track.scrollLeft;
    const ratio =
      maxScroll > 0 ? Math.min(1, Math.max(0, current / maxScroll)) : 0;

    if (progressRef.current) {
      progressRef.current.style.transform = `scaleX(${Math.max(0.125, ratio)})`;
    }

    setCanScrollPrev(current > 8);
    setCanScrollNext(current < maxScroll - 8);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const frameId = window.requestAnimationFrame(syncScrollState);
    track.addEventListener("scroll", syncScrollState, { passive: true });
    window.addEventListener("resize", syncScrollState, { passive: true });

    return () => {
      window.cancelAnimationFrame(frameId);
      track.removeEventListener("scroll", syncScrollState);
      window.removeEventListener("resize", syncScrollState);
    };
  }, [syncScrollState]);

  const scrollTrackBy = (direction: "prev" | "next") => {
    const track = trackRef.current;
    if (!track) return;

    const step =
      window.innerWidth >= 1024
        ? 422
        : window.innerWidth >= 640
          ? Math.round(window.innerWidth * 0.44 + 16)
          : Math.round(window.innerWidth * 0.74 + 14);
    track.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  };

  const totalCases = String(CLINIC_CONFIG.beforeAfterCases.length).padStart(
    2,
    "0"
  );

  return (
    <section
      ref={sectionRef}
      id="results"
      aria-labelledby="results-heading"
      className="paper-grain relative scroll-mt-24 overflow-hidden bg-ink py-12 text-cream sm:py-14 lg:py-28"
    >
      {/* Warm ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-gold/10 blur-3xl"
      />

      {/* Section Header with Dedicated 3D Results Mascot Slot */}
      <div className="relative z-10 mx-auto mb-8 flex max-w-7xl flex-col items-center gap-5 px-5 text-center sm:px-6 lg:mb-12 lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:px-8 lg:text-left">
        <div
          data-results-cta
          className="order-first shrink-0 will-change-transform lg:order-last"
        >
          <InteractiveMascot
            src={results3dImage}
            alt="Dentology 3D tooth mascot holding a framed smile transformation photo"
            variant="dark"
            sizes="(min-width: 1280px) 320px, (min-width: 1024px) 288px, (min-width: 640px) 224px, 192px"
            className="mx-auto lg:mx-0"
            imageClassName="h-auto w-48 sm:w-56 lg:w-72 xl:w-80"
          />
        </div>

        <div className="flex max-w-2xl flex-col items-center lg:items-start">
          <MaskedHeading
            as="h2"
            id="results-heading"
            className="font-heading text-3xl font-extrabold tracking-tight text-cream sm:text-4xl lg:text-[2.85rem] lg:leading-[1.08]"
            lines={[
              <>
                Real Clinical{" "}
                <span className="font-editorial font-normal text-gold-soft">
                  Results
                </span>
              </>,
            ]}
          />

          <MaskedHeading
            as="p"
            delay={0.1}
            duration={0.8}
            className="mt-2.5 text-sm leading-relaxed text-cream/80 sm:text-base lg:mt-3"
            lines={["Actual patient transformations performed at Dentology."]}
          />

          <div data-results-cta className="mt-5 will-change-transform lg:mt-6">
            <button
              type="button"
              onClick={() => openBookingModal()}
              className="inline-flex w-fit cursor-pointer items-center gap-2 rounded-full border-2 border-ink bg-gold px-6 py-2.5 font-heading text-xs font-bold tracking-[0.12em] text-ink uppercase shadow-hard-sm transition-all duration-200 hover:scale-105 hover:bg-gold-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <span>BOOK YOUR CONSULTATION</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Independent Horizontal Scroll Track (Phone: 74vw peek | Tablet: 44vw peek | Desktop: 390px) */}
      <div
        ref={trackRef}
        aria-label="Clinical results horizontal gallery"
        className="relative z-10 flex w-full snap-x snap-mandatory scroll-px-4 gap-3.5 overflow-x-auto scroll-smooth px-4 pt-2 pb-3 no-scrollbar sm:scroll-px-6 sm:gap-4 sm:px-6 lg:scroll-px-16 lg:gap-8 lg:px-16 lg:pb-5 xl:scroll-px-24 xl:px-24"
      >
        {CLINIC_CONFIG.beforeAfterCases.map((item, index) => (
          <div
            key={item.id}
            data-case-card
            className="flex w-[74vw] shrink-0 snap-start will-change-transform sm:w-[44vw] lg:w-auto lg:snap-center"
          >
            <CaseCard item={item} index={index} />
          </div>
        ))}
      </div>

      {/* Horizontal Navigation Arrows + Progress Bar + Clinical Disclaimer (WhatsApp FAB clearance on < lg) */}
      <div className="relative z-10 mx-auto mt-4 w-full max-w-7xl pr-20 pl-4 sm:pr-20 sm:pl-6 lg:mt-5 lg:px-8">
        <div className="flex items-center justify-between gap-4 sm:gap-6">
          <div className="h-1 flex-1 overflow-hidden rounded-full bg-cream/15">
            <div
              ref={progressRef}
              style={{ transform: "scaleX(0.125)" }}
              className="h-full w-full origin-left rounded-full bg-gradient-to-r from-gold via-gold-soft to-gold-bright transition-transform duration-150"
            />
          </div>

          <span className="numeric-tabular hidden shrink-0 text-[11px] font-semibold tracking-[0.18em] text-gold-soft/80 uppercase sm:inline">
            01 — {totalCases} Cases
          </span>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => scrollTrackBy("prev")}
              disabled={!canScrollPrev}
              aria-label="Scroll previous clinical cases"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/45 bg-ink/85 text-cream backdrop-blur-sm transition-all duration-200 hover:border-gold hover:bg-gold hover:text-ink disabled:cursor-not-allowed disabled:opacity-35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrackBy("next")}
              disabled={!canScrollNext}
              aria-label="Scroll next clinical cases"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/45 bg-ink/85 text-cream backdrop-blur-sm transition-all duration-200 hover:border-gold hover:bg-gold hover:text-ink disabled:cursor-not-allowed disabled:opacity-35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <p className="mt-4 text-center text-xs text-cream/55 lg:mt-5">
          All photographs document genuine cases completed by Dentology&apos;s
          Assistant Professors. Individual outcomes depend on clinical
          assessment.
        </p>
      </div>
    </section>
  );
}
