"use client";

import {
  useEffect,
  useRef,
  useState,
  type MouseEvent,
} from "react";
import Image, { type StaticImageData } from "next/image";

export interface InteractiveMascotProps {
  src: StaticImageData | string;
  alt: string;
  variant?: "dark" | "light";
  sizes?: string;
  width?: number;
  height?: number;
  priority?: boolean;
  className?: string;
  imageClassName?: string;
}

const MAX_TILT_DEG = 9;

export default function InteractiveMascot({
  src,
  alt,
  variant = "dark",
  sizes,
  width,
  height,
  priority = false,
  className = "",
  imageClassName = "",
}: InteractiveMascotProps) {
  const [hovered, setHovered] = useState(false);
  const [tilt, setTilt] = useState<{ rx: number; ry: number }>({ rx: 0, ry: 0 });
  const [wiggling, setWiggling] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  const imgRef = useRef<HTMLImageElement | null>(null);
  const reducedMotionRef = useRef(false);
  const wiggleTimerRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const img = imgRef.current;
    if (!img || !img.complete || img.naturalWidth <= 0) return;

    const loadedRaf = window.requestAnimationFrame(() => {
      setIsLoaded(true);
    });
    return () => window.cancelAnimationFrame(loadedRaf);
  }, [src]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPreference = () => {
      reducedMotionRef.current = mediaQuery.matches;
    };

    syncPreference();
    mediaQuery.addEventListener("change", syncPreference);

    return () => {
      mediaQuery.removeEventListener("change", syncPreference);
      if (wiggleTimerRef.current !== null) {
        window.clearTimeout(wiggleTimerRef.current);
      }
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const handleMouseEnter = () => {
    if (reducedMotionRef.current) return;
    setHovered(true);
  };

  const handleMouseMove = (event: MouseEvent<HTMLButtonElement>) => {
    if (reducedMotionRef.current) return;

    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;

    const clampedX = Math.max(-1, Math.min(1, nx));
    const clampedY = Math.max(-1, Math.min(1, ny));

    const ry = Number((clampedX * MAX_TILT_DEG).toFixed(2));
    const rx = Number((-clampedY * MAX_TILT_DEG).toFixed(2));

    setHovered(true);
    setTilt({ rx, ry });
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setTilt({ rx: 0, ry: 0 });
  };

  const handleTapWiggle = () => {
    if (reducedMotionRef.current) return;

    if (wiggleTimerRef.current !== null) {
      window.clearTimeout(wiggleTimerRef.current);
      wiggleTimerRef.current = null;
    }
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }

    setWiggling(false);
    rafRef.current = window.requestAnimationFrame(() => {
      setWiggling(true);
      wiggleTimerRef.current = window.setTimeout(() => {
        setWiggling(false);
        wiggleTimerRef.current = null;
      }, 540);
    });
  };

  const tiltTransform = hovered
    ? `perspective(900px) translate3d(0, -12px, 0) scale(1.07) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
    : "perspective(900px) translate3d(0, 0, 0) scale(1) rotateX(0deg) rotateY(0deg)";

  const tiltTransition = hovered
    ? "transform 160ms cubic-bezier(0.22, 1, 0.36, 1)"
    : "transform 450ms cubic-bezier(0.22, 1, 0.36, 1)";

  const shadowClasses =
    variant === "dark"
      ? "drop-shadow-[0_20px_30px_rgba(0,0,0,0.45)] group-hover:drop-shadow-[0_26px_36px_rgba(212,175,55,0.32)]"
      : "drop-shadow-[0_18px_28px_rgba(0,0,0,0.22)] group-hover:drop-shadow-[0_24px_32px_rgba(20,23,28,0.22)]";

  const haloClasses =
    variant === "dark"
      ? "bg-gold/25"
      : "bg-gold/20";

  return (
    <button
      type="button"
      data-interactive-mascot
      data-mascot-wiggling={wiggling ? "true" : "false"}
      aria-label={alt}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={handleTapWiggle}
      className={`group relative isolate inline-flex shrink-0 cursor-pointer appearance-none items-center justify-center rounded-3xl border-0 bg-transparent p-0 transition-transform duration-150 select-none active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/70 ${className}`}
    >
      {/* Soft Radial Aura Loading Shimmer (No Hard Rectangular Box) */}
      <span
        aria-hidden="true"
        data-mascot-shimmer="true"
        data-loaded={isLoaded ? "true" : "false"}
        className={`pointer-events-none absolute inset-3 -z-10 rounded-full blur-xl transition-opacity duration-500 ease-out ${
          variant === "dark"
            ? "bg-gradient-to-br from-cream/10 via-gold/15 to-gold/10"
            : "bg-gradient-to-br from-[#EAE2D3]/80 via-gold/15 to-[#F3EDE2]/75"
        } ${isLoaded ? "opacity-0" : "opacity-100 motion-safe:animate-pulse"}`}
      />

      {/* Warm Brushed-Gold Studio Halo (Hover) */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-4 -z-10 scale-90 rounded-full opacity-0 blur-2xl transition-all duration-500 group-hover:scale-110 group-hover:opacity-100 ${haloClasses}`}
      />

      {/* GPU-Composited 3D Perspective Tilt + Spring Lift Wrapper */}
      <span
        data-mascot-tilt
        style={{
          transform: tiltTransform,
          transition: tiltTransition,
        }}
        className="block will-change-transform"
      >
        {/* Playful Tap/Click Wiggle Bounce Layer */}
        <span
          onAnimationEnd={() => setWiggling(false)}
          className={`block ${wiggling ? "animate-mascot-wiggle" : ""}`}
        >
          <Image
            ref={imgRef}
            src={src}
            alt={alt}
            sizes={sizes}
            width={width}
            height={height}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : undefined}
            decoding="async"
            quality={90}
            draggable={false}
            onLoad={() => setIsLoaded(true)}
            onError={() => setIsLoaded(true)}
            className={`object-contain transition-[opacity,filter] duration-500 ease-out ${
              isLoaded ? "opacity-100" : "opacity-0"
            } ${shadowClasses} ${imageClassName}`}
          />
        </span>
      </span>
    </button>
  );
}
