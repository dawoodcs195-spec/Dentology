"use client";

import { useState } from "react";
import { HelpCircle, Plus } from "lucide-react";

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
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative scroll-mt-24 bg-white py-20 text-ink sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-cream px-4 py-1.5 text-[11px] font-bold tracking-[0.2em] text-ink uppercase">
            <HelpCircle className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            <span>PATIENT QUESTIONS</span>
          </p>

          <h2
            id="faq-heading"
            className="mt-5 font-heading text-3xl font-extrabold tracking-tight text-ink sm:text-4xl lg:text-[2.65rem] lg:leading-[1.1]"
          >
            Frequently Asked{" "}
            <span className="font-editorial font-normal text-ink underline decoration-gold decoration-2 underline-offset-8">
              Questions
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-ink-2/75">
            Clear answers about our sterilization protocols, evening specialist
            hours, fee transparency, and Board Bazar location.
          </p>
        </div>

        {/* Accordion Items */}
        <div className="mt-12 space-y-4">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-trigger-${item.id}`;

            return (
              <div
                key={item.id}
                className={`overflow-hidden rounded-2xl border-2 border-ink transition-colors duration-300 ${
                  isOpen
                    ? "bg-ink text-cream shadow-hard-gold-sm"
                    : "paper-grain bg-cream text-ink shadow-hard-sm hover:bg-sand/40"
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
            );
          })}
        </div>
      </div>
    </section>
  );
}
