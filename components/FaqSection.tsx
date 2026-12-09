"use client";

import { useEffect, useRef, useState } from "react";
import { Plus } from "lucide-react";
import InteractiveMascot from "@/components/InteractiveMascot";
import { MaskedHeading } from "@/components/MotionReveal";
import OrganicWaveDivider from "@/components/OrganicWaveDivider";
import {
  animateStaggerReveal,
  gsap,
  prefersReducedMotion,
  registerMotionPlugins,
} from "@/lib/animations";
import faq3dImage from "@/public/images/faq-3d.webp";

const FAQ_ITEMS = [
  {
    id: "sterilization",
    question: "What sterilization standards do you follow?",
    answer:
      "We follow strict hospital-grade Class-B vacuum autoclave sterilization for every dental instrument. Each instrument set is individually pouched, heat-sealed, and verified with chemical sterility indicators alongside single-use disposables for complete infection control.",
  },
  {
    id: "walk-ins",
    question: "Do I need an appointment or do you accept evening walk-ins?",
    answer:
      "Evening walk-ins are always welcome Monday to Saturday from 5:00 PM to 8:30 PM. However, booking online guarantees your preferred 30-minute time slot and Assistant Professor without waiting-room delays.",
  },
  {
    id: "pricing",
    question: "Are the listed PKR fees final?",
    answer:
      "All listed PKR figures are transparent starting estimates so you know what to expect before visiting. Because every dental case differs in complexity and materials, your exact personalized treatment plan and final cost are always confirmed clearly after your clinical examination.",
  },
  {
    id: "location",
    question: "Where exactly is Dentology located in Board Bazar?",
    answer:
      "Dentology Dental Clinic is located at Flat No. 6-B, Arbab Plaza, right near Taroon Wedding Hall, Board, Peshawar—easily accessible from University Road and Board Bazar with convenient evening access.",
  },
] as const;

export default function FaqSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  useEffect(() => {
    registerMotionPlugins();

    const section = sectionRef.current;
    const list = listRef.current;
    if (!section || !list || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const subItems = section.querySelectorAll("[data-faq-sub]");
      if (subItems.length) {
        animateStaggerReveal(subItems, {
          trigger: section,
          y: 20,
          duration: 0.72,
          stagger: 0.1,
          delay: 0.12,
          start: "top 85%",
        });
      }

      const rows = list.querySelectorAll("[data-faq-row]");
      if (rows.length) {
        animateStaggerReveal(rows, {
          trigger: list,
          y: 28,
          duration: 0.72,
          stagger: 0.08,
          start: "top 86%",
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section
      ref={sectionRef}
      id="faq"
      aria-labelledby="faq-heading"
      className="paper-grain relative scroll-mt-24 overflow-hidden bg-ink text-ink"
    >
      {/* Top Smooth Organic Wave: Dark .paper-grain (HowItWorksSection) -> Light FAQ Band */}
      <OrganicWaveDivider edge="top" surface="white" flip />

      <div className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-5xl px-5 sm:px-6 lg:px-8">
        {/* Section Header with Dedicated 3D FAQ Mascot Slot */}
        <div className="mb-10 flex flex-col items-center gap-5 text-center lg:mb-12 lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:text-left">
          <div
            data-faq-sub
            className="order-first shrink-0 will-change-transform lg:order-last"
          >
            <InteractiveMascot
              src={faq3dImage}
              alt="Dentology 3D tooth mascot holding a golden question mark"
              variant="light"
              sizes="(min-width: 1280px) 320px, (min-width: 1024px) 288px, (min-width: 640px) 224px, 192px"
              className="mx-auto lg:mx-0"
              imageClassName="h-auto w-48 sm:w-56 lg:w-72 xl:w-80"
            />
          </div>

          <div className="max-w-2xl">
            <MaskedHeading
              as="h2"
              id="faq-heading"
              lineClassName="pb-[0.22em] -mb-[0.22em]"
              className="font-heading text-3xl font-extrabold tracking-tight text-ink sm:text-4xl lg:text-[2.65rem] lg:leading-[1.1]"
              lines={[
                <>
                  Frequently Asked{" "}
                  <span className="font-editorial font-normal text-ink underline decoration-gold decoration-2 underline-offset-8">
                    Questions
                  </span>
                </>,
              ]}
            />

            <p
              data-faq-sub
              className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-ink-2/75 will-change-transform lg:mx-0"
            >
              Clear answers about our sterilization protocols, evening
              specialist hours, fee transparency, and location.
            </p>
          </div>
        </div>

        {/* Accordion Items */}
        <div ref={listRef} className="space-y-4">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-trigger-${item.id}`;

            return (
              <div
                key={item.id}
                data-faq-row
                className="will-change-transform"
              >
                <div
                  className={`overflow-hidden rounded-2xl border-2 border-ink transition-colors duration-300 ${
                    isOpen
                      ? "bg-ink text-cream shadow-hard-gold-sm"
                      : "bg-cream text-ink shadow-hard-sm hover:bg-sand/40"
                  }`}
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(item.id)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:px-7 sm:py-6"
                    >
                      <span className="flex items-baseline gap-3.5">
                        <span
                          className={`numeric-tabular text-xs font-bold tracking-[0.18em] ${
                            isOpen ? "text-gold" : "text-ink/50"
                          }`}
                        >
                          0{index + 1}
                        </span>
                        <span className="font-heading text-base font-bold leading-snug sm:text-lg">
                          {item.question}
                        </span>
                      </span>

                      <span
                        aria-hidden="true"
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 transition-all duration-300 ${
                          isOpen
                            ? "rotate-45 border-gold bg-gold text-ink"
                            : "rotate-0 border-ink bg-white text-ink"
                        }`}
                      >
                        <Plus className="h-4 w-4 stroke-[2.5]" />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="border-t border-gold/20 px-5 pt-4 pb-6 sm:px-7 sm:pl-16">
                        <p className="text-sm leading-relaxed text-cream/85 sm:text-base">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        </div>
      </div>

      {/* Bottom Smooth Organic Wave: Light FAQ Band -> Dark .paper-grain (ContactQuestionSection) */}
      <OrganicWaveDivider edge="bottom" surface="white" />
    </section>
  );
}
