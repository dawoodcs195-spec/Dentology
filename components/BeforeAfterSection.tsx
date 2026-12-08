"use client";

import {
  useCallback,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import Image from "next/image";
import { ArrowRight, MoveHorizontal, Sparkles } from "lucide-react";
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

interface ComparisonSliderCardProps {
  item: BeforeAfterCase;
  index: number;
}

function ComparisonSliderCard({ item, index }: ComparisonSliderCardProps) {
  const [position, setPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const frameRef = useRef<HTMLDivElement | null>(null);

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
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsDragging(true);
    updatePositionFromClientX(event.clientX);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updatePositionFromClientX(event.clientX);
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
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
    <article className="paper-grain flex h-full flex-col rounded-3xl border-2 border-ink bg-cream p-4 text-ink shadow-hard-gold-sm sm:p-5">
      {/* Interactive Draggable Before / After Viewport */}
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
        className="group relative aspect-square w-full cursor-ew-resize select-none overflow-hidden rounded-2xl border-2 border-ink bg-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
      >
        {/* Underlying AFTER Image */}
        <Image
          src={item.afterImage}
          alt={`${item.title} — After treatment at ${CLINIC_CONFIG.name}`}
          fill
          draggable={false}
          sizes="(max-width: 768px) 100vw, 33vw"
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
            sizes="(max-width: 768px) 100vw, 33vw"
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
              isDragging ? "scale-110 bg-gold-bright" : "group-hover:scale-105"
            }`}
          >
            <MoveHorizontal className="h-5 w-5 stroke-[2.25]" />
          </div>
        </div>

        {/* Subtle Bottom Drag Hint */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex justify-center bg-gradient-to-t from-ink/75 via-ink/25 to-transparent pt-8 pb-2.5">
          <span className="rounded-full border border-gold/35 bg-ink/75 px-3 py-0.5 text-[10px] font-semibold tracking-[0.16em] text-gold-soft uppercase backdrop-blur-sm">
            Drag to compare
          </span>
        </div>
      </div>

      {/* Case Caption & Metadata */}
      <div className="mt-5 flex flex-1 flex-col px-1">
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

        <h3 className="mt-3 font-heading text-xl font-extrabold tracking-tight text-ink">
          {item.title}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-ink-2/85">
          {item.caption}
        </p>
      </div>
    </article>
  );
}

export default function BeforeAfterSection() {
  return (
    <section
      id="results"
      aria-labelledby="results-heading"
      className="paper-grain relative scroll-mt-24 overflow-hidden border-t border-gold/25 bg-ink py-20 text-cream sm:py-24 lg:py-28"
    >
      {/* Subtle top gold hairline & warm ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-px w-3/4 -translate-x-1/2 bg-gradient-to-r from-transparent via-gold/60 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-gold/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.22em] text-gold uppercase">
              <Sparkles className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              <span>VERIFIED PATIENT TRANSFORMATIONS</span>
            </p>

            <h2
              id="results-heading"
              className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-cream sm:text-4xl lg:text-[2.8rem] lg:leading-[1.08]"
            >
              Real Clinical{" "}
              <span className="font-editorial font-normal text-gold-soft">
                Results
              </span>
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-cream/80 sm:text-base">
              Actual patient transformations performed at Dentology, Board Bazar.
            </p>
          </div>

          <a
            href="#book"
            className="inline-flex w-fit items-center gap-2 rounded-full border-2 border-ink bg-gold px-5 py-2.5 font-heading text-xs font-bold tracking-[0.12em] text-ink uppercase shadow-hard-sm transition-all duration-200 hover:scale-105 hover:bg-gold-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <span>BOOK YOUR CONSULTATION</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* Interactive Before / After Comparison Grid */}
        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3 lg:gap-8">
          {CLINIC_CONFIG.beforeAfterCases.map((item, index) => (
            <ComparisonSliderCard key={item.id} item={item} index={index} />
          ))}
        </div>

        {/* Clinical Disclaimer Note */}
        <p className="mt-8 text-center text-xs text-cream/55">
          All before &amp; after photographs document genuine cases completed by
          Dentology&apos;s Assistant Professors. Individual treatment outcomes
          depend on clinical assessment.
        </p>
      </div>
    </section>
  );
}
