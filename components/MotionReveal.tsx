"use client";

import { useEffect, useRef, type ReactNode } from "react";
import {
  animateMaskedLines,
  gsap,
  prefersReducedMotion,
  registerMotionPlugins,
} from "@/lib/animations";

type HeadingTag = "h1" | "h2" | "h3" | "p" | "div";

interface MaskedHeadingProps {
  as?: HeadingTag;
  id?: string;
  className?: string;
  lineClassName?: string;
  lines?: readonly ReactNode[];
  children?: ReactNode;
  start?: string;
  duration?: number;
  stagger?: number;
  delay?: number;
  /** Set true when an ancestor GSAP timeline handles animating `[data-reveal-line]`. */
  manual?: boolean;
}

export function MaskedLine({
  children,
  className = "",
  innerClassName = "",
}: {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
}) {
  return (
    <span className={`block overflow-hidden pb-[0.16em] -mb-[0.16em] ${className}`}>
      <span
        data-reveal-line
        className={`block will-change-transform ${innerClassName}`}
      >
        {children}
      </span>
    </span>
  );
}

export function MaskedHeading({
  as = "h2",
  id,
  className,
  lineClassName = "",
  lines,
  children,
  start = "top 86%",
  duration = 0.85,
  stagger = 0.1,
  delay = 0,
  manual = false,
}: MaskedHeadingProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (manual) return;
    registerMotionPlugins();

    const container = containerRef.current;
    if (!container || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const targets = container.querySelectorAll("[data-reveal-line]");
      if (!targets.length) return;

      animateMaskedLines(targets, container, {
        duration,
        stagger,
        delay,
        start,
      });
    }, container);

    return () => ctx.revert();
  }, [delay, duration, manual, stagger, start]);

  const Tag = as;

  const content = lines ? (
    lines.map((line, index) => (
      <MaskedLine key={index} className={lineClassName}>
        {line}
      </MaskedLine>
    ))
  ) : (
    children
  );

  return (
    <div ref={containerRef}>
      <Tag id={id} className={className}>
        {content}
      </Tag>
    </div>
  );
}
