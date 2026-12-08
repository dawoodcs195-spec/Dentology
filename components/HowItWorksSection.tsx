"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CalendarClock, ClipboardList, MessageSquareCheck } from "lucide-react";

const STEPS = [
  {
    number: "01",
    title: "Choose Treatment & Specialist",
    description:
      "Browse transparent PKR estimates or pick your preferred Assistant Professor.",
    bgClass: "bg-gold",
    staggerClass: "md:translate-y-0",
    icon: ClipboardList,
  },
  {
    number: "02",
    title: "Select Your Evening Slot",
    description:
      "Pick any 30-minute slot between 5:00 PM and 8:00 PM (Mon–Sat).",
    bgClass: "bg-gold-soft",
    staggerClass: "md:translate-y-6",
    icon: CalendarClock,
  },
  {
    number: "03",
    title: "Instant Booking ID & WhatsApp",
    description:
      "Receive your DEN-XXXX confirmation code and one-tap WhatsApp pass.",
    bgClass: "bg-sand",
    staggerClass: "md:translate-y-12",
    icon: MessageSquareCheck,
  },
] as const;

export default function HowItWorksSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-step-card]", {
        y: 36,
        opacity: 0,
        duration: 0.75,
        stagger: 0.16,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 78%",
          once: true,
        },
      });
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
        {/* Section Header */}
        <div className="mx-auto mb-10 text-center md:mb-12">
          <h2
            id="how-it-works-heading"
            className="font-heading text-3xl font-extrabold tracking-tight text-cream sm:text-4xl lg:text-[2.85rem] lg:leading-[1.1]"
          >
            How It{" "}
            <span className="font-editorial font-normal text-gold-soft">
              Works
            </span>
          </h2>
        </div>

        {/* 3 Staggered Progressive-Color Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:items-start md:pb-14 lg:gap-8">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div key={step.number} className={step.staggerClass}>
                <article
                  data-step-card
                  className={`relative flex h-full min-h-[260px] flex-col justify-between rounded-3xl border-2 border-ink p-7 text-ink shadow-hard ring-1 ring-cream/25 ${step.bgClass}`}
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
            );
          })}
        </div>
      </div>
    </section>
  );
}
