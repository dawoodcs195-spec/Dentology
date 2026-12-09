import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let pluginsRegistered = false;

export const MOTION_DEFAULTS = {
  ease: "power3.out",
  headingDuration: 0.85,
  headingStagger: 0.1,
  scrollStart: "top 86%",
} as const;

export function registerMotionPlugins(): void {
  if (typeof window === "undefined" || pluginsRegistered) return;
  gsap.registerPlugin(ScrollTrigger);
  pluginsRegistered = true;
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export interface StaggerRevealOptions {
  trigger: Element;
  y?: number;
  duration?: number;
  stagger?: number;
  delay?: number;
  start?: string;
  ease?: string;
}

export function animateMaskedLines(
  targets: gsap.TweenTarget,
  trigger: Element,
  options?: {
    duration?: number;
    stagger?: number;
    delay?: number;
    start?: string;
    ease?: string;
  }
): gsap.core.Tween {
  registerMotionPlugins();

  return gsap.fromTo(
    targets,
    {
      yPercent: 105,
      opacity: 0,
    },
    {
      yPercent: 0,
      opacity: 1,
      duration: options?.duration ?? MOTION_DEFAULTS.headingDuration,
      stagger: options?.stagger ?? MOTION_DEFAULTS.headingStagger,
      delay: options?.delay ?? 0,
      ease: options?.ease ?? MOTION_DEFAULTS.ease,
      clearProps: "transform",
      scrollTrigger: {
        trigger,
        start: options?.start ?? MOTION_DEFAULTS.scrollStart,
        once: true,
      },
    }
  );
}

export function animateStaggerReveal(
  targets: gsap.TweenTarget,
  options: StaggerRevealOptions
): gsap.core.Tween {
  registerMotionPlugins();

  return gsap.fromTo(
    targets,
    {
      y: options.y ?? 40,
      opacity: 0,
    },
    {
      y: 0,
      opacity: 1,
      duration: options.duration ?? 0.8,
      stagger: options.stagger ?? 0.1,
      delay: options.delay ?? 0,
      ease: options.ease ?? MOTION_DEFAULTS.ease,
      clearProps: "transform",
      scrollTrigger: {
        trigger: options.trigger,
        start: options.start ?? MOTION_DEFAULTS.scrollStart,
        once: true,
      },
    }
  );
}

export function animateMediaSettle(
  targets: gsap.TweenTarget,
  trigger: Element,
  options?: {
    fromScale?: number;
    duration?: number;
    stagger?: number;
    delay?: number;
    start?: string;
  }
): gsap.core.Tween {
  registerMotionPlugins();

  return gsap.fromTo(
    targets,
    {
      scale: options?.fromScale ?? 1.06,
    },
    {
      scale: 1,
      duration: options?.duration ?? 1.0,
      stagger: options?.stagger ?? 0,
      delay: options?.delay ?? 0,
      ease: MOTION_DEFAULTS.ease,
      clearProps: "transform",
      scrollTrigger: {
        trigger,
        start: options?.start ?? MOTION_DEFAULTS.scrollStart,
        once: true,
      },
    }
  );
}

export { gsap, ScrollTrigger };
