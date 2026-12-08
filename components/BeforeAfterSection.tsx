"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  MoveHorizontal,
} from "lucide-react";
import {
  CLINIC_CONFIG,
  type BeforeAfterCase,
  type TreatmentCategory,
} from "@/config/clinic";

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
    <article className="group flex w-[84vw] max-w-[350px] shrink-0 snap-center flex-col rounded-3xl border-2 border-ink bg-cream p-4 text-ink shadow-hard-sm transition-transform duration-300 hover:-translate-y-1 sm:p-5 md:w-[370px] lg:w-[390px]">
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
          className="relative aspect-[4/3.6] w-full cursor-ew-resize select-none overflow-hidden rounded-2xl border-2 border-ink bg-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          {/* Underlying AFTER Image */}
          <Image
            src={item.afterImage}
            alt={`${item.title} — After treatment at ${CLINIC_CONFIG.name}`}
            fill
            draggable={false}
            sizes="(max-width: 768px) 84vw, 390px"
            className="pointer-events-none object-cover object-center"
          />

          {/* Clipped BEFORE Overlay */}
          <div
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
            className="pointer-events-none absolute inset-0"
          >
            <Image
              src={item.beforeImage}
              alt={`${item.title} — Before treatment at ${CLINIC_CONFIG.name}`}
              fill
              draggable={false}
              sizes="(max-width: 768px) 84vw, 390px"
              className="pointer-events-none object-cover object-center"
            />
          </div>

          {/* Before / After Pill Labels */}
          <span className="pointer-events-none absolute top-3 left-3 z-20 rounded-full border border-gold/50 bg-ink/85 px-3 py-1 text-[10px] font-bold tracking-[0.16em] text-cream uppercase backdrop-blur-sm">
            Before
          </span>
          <span className="pointer-events-none absolute top-3 right-3 z-20 rounded-full border border-ink bg-gold px-3 py-1 text-[10px] font-bold tracking-[0.16em] text-ink uppercase shadow-xs">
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
              className={`absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-ink bg-gold text-ink shadow-hard-sm transition-transform duration-150 ${
                isDragging
                  ? "scale-110 bg-gold-bright"
                  : "group-hover:scale-105"
              }`}
            >
              <MoveHorizontal className="h-5 w-5 stroke-[2.25]" />
            </div>
          </div>

          {/* Subtle Bottom Drag Hint */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex justify-center bg-gradient-to-t from-ink/75 via-ink/25 to-transparent pt-7 pb-2.5">
            <span className="rounded-full border border-gold/35 bg-ink/75 px-3 py-0.5 text-[10px] font-semibold tracking-[0.16em] text-gold-soft uppercase backdrop-blur-sm">
              Drag to compare
            </span>
          </div>
        </div>
      ) : (
        /* Single Full-Frame Clinical Result Photo (Case 08) */
        <div className="relative aspect-[4/3.6] w-full overflow-hidden rounded-2xl border-2 border-ink bg-ink">
          {singleResultImage && (
            <Image
              src={singleResultImage}
              alt={`${item.title} — Clinical result at ${CLINIC_CONFIG.name}`}
              fill
              sizes="(max-width: 768px) 84vw, 390px"
              className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          )}

          <span className="pointer-events-none absolute top-3 right-3 z-20 rounded-full border border-ink bg-gold px-3 py-1 text-[10px] font-bold tracking-[0.16em] text-ink uppercase shadow-xs">
            Final Result
          </span>
        </div>
      )}

      {/* Case Caption & Metadata */}
      <div className="mt-4 flex flex-1 flex-col px-1">
        <div className="flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center rounded-full border px-3 py-0.5 text-[10px] font-bold tracking-[0.14em] uppercase ${CATEGORY_PILL_STYLES[item.category]}`}
          >
            {item.category}
          </span>
          <span className="numeric-tabular text-xs font-bold tracking-widest text-ink/45">
            CASE {caseNumber}
          </span>
        </div>

        <h3 className="mt-2.5 font-heading text-xl font-extrabold tracking-tight text-ink">
          {item.title}
        </h3>

        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-ink-2/85">
          {item.caption}
        </p>
      </div>
    </article>
  );
}

export default function BeforeAfterSection() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const syncScrollState = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    const current = track.scrollLeft;
    const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, current / maxScroll)) : 0;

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

    const cardWidth = window.innerWidth >= 1024 ? 422 : window.innerWidth >= 768 ? 402 : 340;
    track.scrollBy({
      left: direction === "next" ? cardWidth : -cardWidth,
      behavior: "smooth",
    });
  };

  const totalCases = String(CLINIC_CONFIG.beforeAfterCases.length).padStart(
    2,
    "0"
  );

  return (
    <section
      id="results"
      aria-labelledby="results-heading"
      className="paper-grain relative scroll-mt-24 overflow-hidden bg-ink py-20 text-cream sm:py-24 lg:py-28"
    >
      {/* Warm ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-gold/10 blur-3xl"
      />

      {/* Centered Section Header */}
      <div className="relative z-10 mx-auto mb-10 flex max-w-3xl flex-col items-center px-5 text-center sm:px-6 md:mb-12 lg:px-8">
        <h2
          id="results-heading"
          className="font-heading text-3xl font-extrabold tracking-tight text-cream sm:text-4xl lg:text-[2.85rem] lg:leading-[1.08]"
        >
          Real Clinical{" "}
          <span className="font-editorial font-normal text-gold-soft">
            Results
          </span>
        </h2>

        <p className="mt-3 text-sm leading-relaxed text-cream/80 sm:text-base">
          Actual patient transformations performed at Dentology.
        </p>

        <a
          href="#book"
          className="mt-6 inline-flex w-fit items-center gap-2 rounded-full border-2 border-ink bg-gold px-6 py-2.5 font-heading text-xs font-bold tracking-[0.12em] text-ink uppercase shadow-hard-sm transition-all duration-200 hover:scale-105 hover:bg-gold-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          <span>BOOK YOUR CONSULTATION</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>

      {/* Independent Horizontal Scroll Track (Zero Vertical Scroll-Jacking) */}
      <div
        ref={trackRef}
        aria-label="Clinical results horizontal gallery"
        className="relative z-10 flex w-full snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-5 pt-2 pb-5 no-scrollbar sm:px-6 md:gap-8 md:px-10 lg:px-16 xl:px-24"
      >
        {CLINIC_CONFIG.beforeAfterCases.map((item, index) => (
          <CaseCard key={item.id} item={item} index={index} />
        ))}
      </div>

      {/* Horizontal Navigation Arrows + Progress Bar + Clinical Disclaimer */}
      <div className="relative z-10 mx-auto mt-5 w-full max-w-7xl px-5 sm:px-6 lg:px-8">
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

        <p className="mt-5 text-center text-xs text-cream/55">
          All photographs document genuine cases completed by Dentology&apos;s
          Assistant Professors. Individual outcomes depend on clinical
          assessment.
        </p>
      </div>
    </section>
  );
}
