"use client";

import { useEffect, useRef } from "react";
import { CalendarClock, ClipboardList, MessageSquareCheck } from "lucide-react";
import InteractiveMascot from "@/components/InteractiveMascot";
import { MaskedHeading } from "@/components/MotionReveal";
import {
  animateStaggerReveal,
  gsap,
  prefersReducedMotion,
  registerMotionPlugins,
} from "@/lib/animations";
import howItWorks3dImage from "@/public/images/how-it-works-3d.webp";

const STEPS = [
  {
    number: "01",
    title: "Choose Treatment & Specialist",
    description:
      "Browse transparent PKR estimates or pick your preferred Assistant Professor.",
    bgClass: "bg-gold",
    staggerClass: "md:translate-y-0",
    tiltClass: "-rotate-1",
    icon: ClipboardList,
  },
  {
    number: "02",
    title: "Choose a Preferred Evening Slot",
    description:
      "Pick any 30-minute slot between 5:00 PM and 8:00 PM (Mon–Sat).",
    bgClass: "bg-gold-soft",
    staggerClass: "md:translate-y-6",
    tiltClass: "rotate-1",
    icon: CalendarClock,
  },
  {
    number: "03",
    title: "Send Your Request on WhatsApp",
    description:
      "Send your request with your DEN-XXXX reference. Dentology confirms your appointment on WhatsApp.",
    bgClass: "bg-sand",
    staggerClass: "md:translate-y-12",
    tiltClass: "-rotate-1",
    icon: MessageSquareCheck,
  },
] as const;

export default function HowItWorksSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    registerMotionPlugins();

    const section = sectionRef.current;
    const grid = gridRef.current;
    if (!section || !grid || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const mascot = section.querySelector("[data-how-mascot]");
      if (mascot) {
        animateStaggerReveal(mascot, {
          trigger: section,
          y: 26,
          duration: 0.78,
          delay: 0.1,
          start: "top 86%",
        });
      }

      const cards = grid.querySelectorAll("[data-step-card]");
      if (cards.length) {
        animateStaggerReveal(cards, {
          trigger: grid,
          y: 44,
          duration: 0.85,
          stagger: 0.14,
          start: "top 84%",
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="paper-grain relative scroll-mt-24 overflow-hidden bg-ink py-20 text-cream sm:py-24 lg:py-28"
    >
      {/* Subtle golden glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-80 w-80 rounded-full bg-gold/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* Section Header with Dedicated 3D How It Works Mascot Slot */}
        <div className="mb-8 flex flex-col items-center gap-5 text-center lg:mb-12 lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:text-left">
          <div
            data-how-mascot
            className="order-first shrink-0 will-change-transform lg:order-last"
          >
            <InteractiveMascot
              src={howItWorks3dImage}
              alt="Dentology 3D tooth mascot holding a 3-step How It Works clipboard"
              variant="dark"
              sizes="(min-width: 1280px) 320px, (min-width: 1024px) 288px, (min-width: 640px) 224px, 192px"
              className="mx-auto lg:mx-0"
              imageClassName="h-auto w-48 sm:w-56 lg:w-72 xl:w-80"
            />
          </div>

          <div className="max-w-2xl">
            <MaskedHeading
              as="h2"
              id="how-it-works-heading"
              className="font-heading text-3xl font-extrabold tracking-tight text-cream sm:text-4xl lg:text-[2.85rem] lg:leading-[1.1]"
              lines={[
                <>
                  How It{" "}
                  <span className="font-editorial font-normal text-gold-soft">
                    Works
                  </span>
                </>,
              ]}
            />
          </div>
        </div>

        {/* 3 Staggered Progressive-Color Cards */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 gap-6 md:grid-cols-3 md:items-start md:pb-14 lg:gap-8"
        >
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div key={step.number} className={step.staggerClass}>
                <div data-step-card className="h-full will-change-transform">
                  <article
                    className={`relative flex h-full min-h-[260px] flex-col justify-between rounded-3xl border-2 border-ink p-7 text-ink shadow-hard ring-1 ring-cream/25 transition-all duration-300 hover:rotate-0 hover:-translate-y-1 ${step.tiltClass} ${step.bgClass}`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <span className="numeric-tabular inline-flex items-center rounded-full border-2 border-ink bg-ink px-3.5 py-1 text-xs font-bold tracking-[0.18em] text-gold uppercase">
                        STEP {step.number}
                      </span>

                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-2 border-ink bg-cream text-ink shadow-hard-sm">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                    </div>

                    <div className="mt-8">
                      <h3 className="font-heading text-2xl font-extrabold leading-snug tracking-tight text-ink">
                        {step.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed font-medium text-ink/85 sm:text-base">
                        {step.description}
                      </p>
                    </div>
                  </article>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
