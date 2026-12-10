"use client";

import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";

const INTRO_SESSION_KEY = "dentology_intro_seen";
const DRAW_HOLD_MS = 1100;
const GLIDE_DURATION_MS = 550;
const HANDOFF_FADE_MS = 90;

const LETTER_START_DELAY_MS = 200;
const LETTER_STAGGER_MS = 75;

type IntroPhase = "drawing" | "gliding" | "handoff" | "done";

interface GlideTransform {
  deltaX: number;
  deltaY: number;
  scale: number;
  rotateDeg: number;
  targetFound: boolean;
}

// Pixel-traced vector geometry matching public/images/dentology-logo.png (1024x434)
const TOOTH_OUTLINE_PATH =
  "M 690 166 C 696 105, 712 26, 767 25 C 804 25, 822 65, 875 67 C 928 65, 969 75, 967 136 C 966 196, 932 232, 910 264 C 899 282, 899 322, 876 355 C 856 382, 826 396, 809 393 C 792 390, 794 366, 802 342 C 810 318, 807 288, 782 288 C 756 288, 750 318, 745 342 C 740 364, 725 369, 712 361 C 697 352, 691 334, 688 312";

const SWOOSH_CRESCENT_PATH =
  "M 557 18 C 625 90, 722 146, 847 173 C 722 160, 616 108, 557 18 Z";

const SWOOSH_MASK_STROKE_PATH = "M 552 14 Q 662 148 852 175";

// Exact pixel-measured center X positions of all 9 characters in dentology-logo.png (1024x434)
const WORDMARK_LETTERS: readonly { char: string; cx: number }[] = [
  { char: "d", cx: 120 },
  { char: "e", cx: 212 },
  { char: "n", cx: 300 },
  { char: "t", cx: 366 },
  { char: "o", cx: 429 },
  { char: "l", cx: 491 },
  { char: "o", cx: 552 },
  { char: "g", cx: 641 },
  { char: "y", cx: 727 },
];

function markIntroSeen() {
  try {
    window.sessionStorage.setItem(INTRO_SESSION_KEY, "true");
  } catch {
    // Ignore storage restrictions in private browsing
  }
}

function hasIntroBeenSeen(): boolean {
  try {
    const val = window.sessionStorage.getItem(INTRO_SESSION_KEY);
    return val === "true" || val === "1";
  } catch {
    return false;
  }
}

export default function LogoIntroOverlay() {
  const uid = useId();
  const goldGradId = `${uid}-tooth-gold`;
  const swooshMaskId = `${uid}-swoosh-mask`;

  // Render immediately at 0ms on initial load (hidden pre-paint via data-intro-skip if already seen / reduced motion)
  const [phase, setPhase] = useState<IntroPhase>("drawing");
  const [glide, setGlide] = useState<GlideTransform | null>(null);

  const pillRef = useRef<HTMLDivElement | null>(null);
  const phaseRef = useRef<IntroPhase>("drawing");
  const drawTimerRef = useRef<number | null>(null);
  const glideTimersRef = useRef<number[]>([]);

  const clearDrawTimer = useCallback(() => {
    if (drawTimerRef.current !== null) {
      window.clearTimeout(drawTimerRef.current);
      drawTimerRef.current = null;
    }
  }, []);

  const clearGlideTimers = useCallback(() => {
    for (const id of glideTimersRef.current) {
      window.clearTimeout(id);
    }
    glideTimersRef.current = [];
  }, []);

  const scheduleGlide = useCallback((fn: () => void, delayMs: number) => {
    const id = window.setTimeout(fn, delayMs);
    glideTimersRef.current.push(id);
    return id;
  }, []);

  const startGlideToNavbar = useCallback(() => {
    if (phaseRef.current !== "drawing") return;

    clearDrawTimer();
    clearGlideTimers();
    phaseRef.current = "gliding";
    markIntroSeen();

    const pillEl = pillRef.current;
    const navbarLogoEl = document.querySelector<HTMLElement>("[data-navbar-logo]");

    let nextGlide: GlideTransform = {
      deltaX: 0,
      deltaY: -120,
      scale: 0.4,
      rotateDeg: -2,
      targetFound: false,
    };

    if (pillEl && navbarLogoEl) {
      const pillRect = pillEl.getBoundingClientRect();
      const targetRect = navbarLogoEl.getBoundingClientRect();

      const targetVisible =
        targetRect.width > 0 &&
        targetRect.height > 0 &&
        targetRect.right > 0 &&
        targetRect.bottom > 0 &&
        targetRect.left < window.innerWidth;

      if (targetVisible) {
        const pillCenterX = pillRect.left + pillRect.width / 2;
        const pillCenterY = pillRect.top + pillRect.height / 2;
        const targetCenterX = targetRect.left + targetRect.width / 2;
        const targetCenterY = targetRect.top + targetRect.height / 2;

        const pillBaseWidth = pillEl.offsetWidth || pillRect.width;
        const targetBaseWidth = navbarLogoEl.offsetWidth || targetRect.width;
        const scale =
          pillBaseWidth > 0 ? targetBaseWidth / pillBaseWidth : 0.38;

        nextGlide = {
          deltaX: targetCenterX - pillCenterX,
          deltaY: targetCenterY - pillCenterY,
          scale,
          rotateDeg: -2,
          targetFound: true,
        };
      }
    }

    setGlide(nextGlide);
    setPhase("gliding");

    scheduleGlide(() => {
      phaseRef.current = "handoff";
      setPhase("handoff");

      scheduleGlide(() => {
        phaseRef.current = "done";
        setPhase("done");
      }, HANDOFF_FADE_MS);
    }, GLIDE_DURATION_MS);
  }, [clearDrawTimer, clearGlideTimers, scheduleGlide]);

  // Synchronously unmount before paint if already seen in this session or reduced motion is preferred
  useLayoutEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion || hasIntroBeenSeen()) {
      phaseRef.current = "done";
      document.documentElement.setAttribute("data-intro-skip", "true");
      const rafId = window.requestAnimationFrame(() => {
        setPhase("done");
      });
      return () => window.cancelAnimationFrame(rafId);
    }

    document.documentElement.removeAttribute("data-intro-skip");
    return undefined;
  }, []);

  // Trigger Stage 3 glide at 1.10s (after tooth, swoosh, and all 9 letters finish writing at ~1.06s)
  useEffect(() => {
    if (phase !== "drawing" || phaseRef.current !== "drawing") return;

    clearDrawTimer();
    drawTimerRef.current = window.setTimeout(() => {
      drawTimerRef.current = null;
      startGlideToNavbar();
    }, DRAW_HOLD_MS);

    return () => {
      clearDrawTimer();
    };
  }, [phase, clearDrawTimer, startGlideToNavbar]);

  // Allow keyboard Escape/Enter/Space skip during drawing without touching body overflow
  useEffect(() => {
    if (phase !== "drawing") return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" || event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        startGlideToNavbar();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [phase, startGlideToNavbar]);

  // Cleanup all timers on unmount
  useEffect(() => {
    return () => {
      clearDrawTimer();
      clearGlideTimers();
    };
  }, [clearDrawTimer, clearGlideTimers]);

  if (phase === "done") {
    return null;
  }

  const isGliding = phase === "gliding" || phase === "handoff";
  const isHandoff = phase === "handoff";

  const backdropStyle: CSSProperties = {
    backgroundColor: isGliding
      ? "rgba(20, 23, 28, 0)"
      : "rgba(20, 23, 28, 0.45)",
    backdropFilter: isGliding ? "blur(0px)" : "blur(12px)",
    WebkitBackdropFilter: isGliding ? "blur(0px)" : "blur(12px)",
    transition: `background-color ${GLIDE_DURATION_MS}ms cubic-bezier(0.22, 1, 0.36, 1), backdrop-filter ${GLIDE_DURATION_MS}ms cubic-bezier(0.22, 1, 0.36, 1), -webkit-backdrop-filter ${GLIDE_DURATION_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`,
  };

  const pillTransformStyle: CSSProperties =
    isGliding && glide
      ? {
          transform: `translate3d(${glide.deltaX.toFixed(2)}px, ${glide.deltaY.toFixed(2)}px, 0) scale(${glide.scale.toFixed(4)}) rotate(${glide.rotateDeg}deg)`,
          opacity: isHandoff || !glide.targetFound ? 0 : 1,
          transition: isHandoff
            ? `opacity ${HANDOFF_FADE_MS}ms ease-out`
            : `transform ${GLIDE_DURATION_MS}ms cubic-bezier(0.22, 1, 0.36, 1), opacity ${GLIDE_DURATION_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`,
        }
      : {
          transform: "translate3d(0, 0, 0) scale(1) rotate(0deg)",
          opacity: 1,
        };

  return (
    <div
      role="presentation"
      data-logo-intro-overlay="true"
      data-intro-phase={phase}
      onClick={startGlideToNavbar}
      style={backdropStyle}
      className={`fixed inset-0 z-[100] flex items-center justify-center touch-none overscroll-none ${
        isGliding ? "pointer-events-none" : "cursor-pointer"
      }`}
    >
      {/* Subtle warm ambient gold halo behind the centered intro pill */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute h-56 w-80 rounded-full bg-gold/18 blur-3xl transition-opacity duration-500 sm:h-72 sm:w-[440px] ${
          isGliding ? "opacity-0" : "opacity-100"
        }`}
      />

      {/* Centered White Rounded Pill Matching Navbar Badge Proportions */}
      <div
        ref={pillRef}
        data-intro-pill="true"
        style={pillTransformStyle}
        className={`relative origin-center will-change-transform ${
          isGliding ? "intro-complete" : ""
        }`}
      >
        <div className="inline-flex items-center justify-center rounded-full border-[4px] border-ink bg-white px-8 py-3.5 shadow-[9px_9px_0_0_#111827] sm:border-[5px] sm:px-11 sm:py-4 sm:shadow-[11px_11px_0_0_#111827]">
          <svg
            viewBox="0 0 1024 434"
            fill="none"
            role="img"
            aria-label="Dentology Dental Clinic"
            className="h-[74px] w-[175px] overflow-visible sm:h-[104px] sm:w-[245px]"
          >
            <defs>
              {/* Exact Dentology Gold Gradient */}
              <linearGradient
                id={goldGradId}
                x1="690"
                y1="25"
                x2="965"
                y2="395"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#E9BE31" />
                <stop offset="52%" stopColor="#D4AF37" />
                <stop offset="100%" stopColor="#DFB329" />
              </linearGradient>

              {/* Animated Stroke Mask for the Exact Tapered Charcoal Swoosh */}
              <mask id={swooshMaskId} maskUnits="userSpaceOnUse">
                <path
                  d={SWOOSH_MASK_STROKE_PATH}
                  pathLength={1}
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="36"
                  strokeLinecap="round"
                  className="intro-swoosh-stroke"
                />
              </mask>
            </defs>

            {/* 1. Gold Tooth Outline (0ms - 550ms) */}
            <path
              data-intro-tooth
              d={TOOTH_OUTLINE_PATH}
              pathLength={1}
              fill="none"
              stroke={`url(#${goldGradId})`}
              strokeWidth="15.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="intro-tooth-stroke"
            />

            {/* 2. Signature Charcoal Swoosh (180ms - 650ms) */}
            <path
              data-intro-swoosh
              d={SWOOSH_CRESCENT_PATH}
              fill="#14171C"
              mask={`url(#${swooshMaskId})`}
            />

            {/* 3. Sequential Letter-by-Letter Pen-Stroke Write-On: d -> e -> n -> t -> o -> l -> o -> g -> y */}
            <g data-intro-wordmark>
              {WORDMARK_LETTERS.map((item, idx) => (
                <text
                  key={`${item.char}-${idx}`}
                  data-intro-char={item.char}
                  data-intro-char-index={idx}
                  x={item.cx}
                  y={261}
                  textAnchor="middle"
                  fill="#14171C"
                  stroke="#14171C"
                  strokeWidth="3.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fontSize="125"
                  fontWeight="600"
                  fontFamily="var(--font-plus-jakarta-sans), ui-sans-serif, system-ui, sans-serif"
                  style={{
                    animationDelay: `${LETTER_START_DELAY_MS + idx * LETTER_STAGGER_MS}ms`,
                  }}
                  className="intro-letter-char"
                >
                  {item.char}
                </text>
              ))}
            </g>

            {/* 4. Matching Clinic Tagline Sweeping In Beneath */}
            <text
              x="93"
              y="333"
              fill="#14171C"
              fontSize="26.5"
              fontWeight="500"
              letterSpacing="0.4"
              fontFamily="var(--font-inter), ui-sans-serif, system-ui, sans-serif"
              className="intro-tagline-reveal"
            >
              Implants | Surgery | Cosmetics | Restorative
            </text>
          </svg>
        </div>
      </div>
    </div>
  );
}
