"use client";

import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { useBookingModal } from "@/components/BookingModalContext";
import InteractiveMascot from "@/components/InteractiveMascot";
import { MaskedHeading } from "@/components/MotionReveal";
import OrganicWaveDivider from "@/components/OrganicWaveDivider";
import ShimmerImage from "@/components/ShimmerImage";
import { CLINIC_CONFIG } from "@/config/clinic";
import {
  animateMediaSettle,
  animateStaggerReveal,
  gsap,
  prefersReducedMotion,
  registerMotionPlugins,
} from "@/lib/animations";
import dentists3dImage from "@/public/images/dentists-3d.webp";

function getDoctorLastName(name: string): string {
  const parts = name.trim().split(/\s+/);
  return parts[parts.length - 1] || name;
}

export default function SpecialistsSection() {
  const { openBookingModal } = useBookingModal();
  const sectionRef = useRef<HTMLElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    registerMotionPlugins();

    const section = sectionRef.current;
    const grid = gridRef.current;
    if (!section || !grid || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const subItems = section.querySelectorAll("[data-specialists-sub]");
      if (subItems.length) {
        animateStaggerReveal(subItems, {
          trigger: section,
          y: 22,
          duration: 0.75,
          stagger: 0.08,
          delay: 0.14,
          start: "top 84%",
        });
      }

      const cards = grid.querySelectorAll("[data-specialist-card]");
      if (cards.length) {
        animateStaggerReveal(cards, {
          trigger: grid,
          y: 48,
          duration: 0.85,
          stagger: 0.14,
          start: "top 84%",
        });
      }

      const portraits = grid.querySelectorAll("[data-specialist-portrait]");
      if (portraits.length) {
        animateMediaSettle(portraits, grid, {
          fromScale: 1.06,
          duration: 1.05,
          stagger: 0.14,
          start: "top 84%",
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  const handleSelectDoctor = (doctorId: string) => {
    openBookingModal({ doctorId });
  };

  return (
    <section
      ref={sectionRef}
      id="specialists"
      aria-labelledby="specialists-heading"
      className="paper-grain relative scroll-mt-24 overflow-hidden bg-ink text-ink"
    >
      {/* Top Smooth Organic Wave: Dark .paper-grain (ServicesTrack) -> Light Specialists Band */}
      <OrganicWaveDivider edge="top" surface="white" flip />

      <div className="bg-white pt-6 pb-8 lg:py-24">
        <div className="mx-auto max-w-7xl lg:px-8">
        {/* Section Header with Dedicated 3D Dentist Mascot Slot */}
        <div className="mx-auto mb-8 flex max-w-6xl flex-col items-center gap-5 px-3.5 text-center sm:px-6 lg:mb-12 lg:max-w-none lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:px-0 lg:text-left">
          <div
            data-specialists-sub
            className="order-first shrink-0 will-change-transform lg:order-last"
          >
            <InteractiveMascot
              src={dentists3dImage}
              alt="Dentology 3D professor tooth mascot wearing glasses and stethoscope"
              variant="light"
              sizes="(min-width: 1280px) 320px, (min-width: 1024px) 288px, (min-width: 640px) 224px, 192px"
              className="mx-auto lg:mx-0"
              imageClassName="h-auto w-48 sm:w-56 lg:w-72 xl:w-80"
            />
          </div>

          <div className="max-w-2xl">
            <MaskedHeading
              as="h2"
              id="specialists-heading"
              className="font-serif text-2xl leading-none font-bold tracking-tight text-ink uppercase sm:text-3xl lg:text-6xl lg:leading-[0.95]"
              lines={[
                "MEET YOUR",
                <span key="dentists" className="text-gold">
                  DENTISTS
                </span>,
              ]}
            />

            <p
              data-specialists-sub
              className="mt-1.5 font-heading text-sm font-semibold tracking-tight text-ink sm:text-base lg:mt-5 lg:text-2xl"
            >
              Led by{" "}
              <span className="underline decoration-gold decoration-2 underline-offset-4 lg:underline-offset-6">
                University Professors
              </span>
            </p>

            <p
              data-specialists-sub
              className="mx-auto mt-1.5 max-w-md text-xs leading-relaxed text-ink-2/80 sm:text-sm lg:mx-0 lg:mt-3.5 lg:max-w-2xl lg:text-lg"
            >
              Every consultation and procedure is performed directly by senior
              postgraduate dental faculty.
            </p>
          </div>
        </div>

        {/* Mobile/Tablet: Maximized 2-Top + 1-Centered-Bottom (grid-cols-4) | Desktop: 3-Column Row */}
        <div
          ref={gridRef}
          className="mx-auto grid max-w-6xl grid-cols-4 gap-2.5 px-2.5 sm:gap-3.5 sm:px-5 lg:max-w-none lg:grid-cols-3 lg:gap-8 lg:px-0"
        >
          {CLINIC_CONFIG.specialists.map((specialist, index) => {
            const lastName = getDoctorLastName(specialist.name);
            const gridSpanClass =
              index === 2
                ? "col-span-2 col-start-2 lg:col-span-1 lg:col-start-auto"
                : "col-span-2 lg:col-span-1";

            return (
              <div
                key={specialist.id}
                data-specialist-card
                className={`${gridSpanClass} h-full will-change-transform`}
              >
                <article className="group flex h-full flex-col rounded-xl border-2 border-ink/80 bg-cream p-2 shadow-hard-sm transition-transform duration-300 hover:-translate-y-1.5 sm:p-3 lg:rounded-3xl lg:border-ink lg:p-6">
                  {/* Full Uncropped Portrait (aspect-[4/5] on < lg | aspect-[4/4.2] on lg:) */}
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg border-2 border-ink bg-ink lg:aspect-[4/4.2] lg:rounded-2xl">
                    <div
                      data-specialist-portrait
                      className="relative h-full w-full will-change-transform"
                    >
                      <ShimmerImage
                        src={specialist.image}
                        alt={`${specialist.fullName} — ${CLINIC_CONFIG.name}`}
                        variant="light"
                        fill
                        loading="lazy"
                        decoding="async"
                        quality={90}
                        sizes="(max-width: 1024px) 50vw, 33vw"
                        className="object-cover object-top group-hover:scale-[1.03]"
                      />
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="mt-2 flex flex-1 flex-col lg:mt-5">
                    {/* Warm Gold Academic Rank Pill */}
                    <div>
                      <span className="inline-flex items-center rounded-full border border-ink/20 bg-gold-soft px-2 py-0.5 text-[8px] font-bold tracking-wider text-ink uppercase sm:text-[9px] lg:px-3.5 lg:py-1 lg:text-[11px] lg:tracking-[0.14em]">
                        {specialist.title}
                      </span>
                    </div>

                    {/* Doctor Name */}
                    <h3 className="mt-1 font-serif text-[13px] leading-tight font-bold tracking-tight text-ink sm:text-base lg:mt-3.5 lg:font-heading lg:text-2xl lg:font-extrabold">
                      {specialist.name}
                    </h3>

                    {/* Clean Text Credentials (1-line clamp on mobile, full on desktop) */}
                    <p className="mt-0.5 line-clamp-1 text-[9px] leading-relaxed font-semibold tracking-wide text-ink-2/75 sm:text-[10px] lg:mt-1.5 lg:line-clamp-none lg:min-h-[2.45rem] lg:text-xs">
                      {specialist.credentials}
                    </p>

                    {/* Hairline Divider & Specialty Summary */}
                    <p className="mt-1.5 line-clamp-2 border-t border-ink/10 pt-1.5 text-[9px] leading-snug font-medium text-ink-2 sm:text-[11px] lg:mt-4 lg:line-clamp-none lg:pt-4 lg:text-sm lg:leading-relaxed">
                      {specialist.focus}
                    </p>

                    {/* Bottom-Aligned Charcoal Black CTA */}
                    <div className="mt-auto pt-2 lg:pt-6">
                      <button
                        type="button"
                        onClick={() => handleSelectDoctor(specialist.id)}
                        className="inline-flex w-full cursor-pointer items-center justify-between rounded-full border-2 border-ink bg-ink px-2.5 py-1.5 font-heading text-[8px] font-bold tracking-wider text-cream uppercase shadow-hard-sm transition-all duration-200 hover:bg-gold hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:text-[10px] lg:px-5 lg:py-3 lg:text-xs lg:tracking-[0.12em]"
                      >
                        <span className="whitespace-nowrap lg:hidden">
                          BOOK DR. {lastName.toUpperCase()}
                        </span>
                        <span className="hidden lg:inline">
                          BOOK WITH DR. {lastName.toUpperCase()}
                        </span>
                        <ArrowRight
                          className="h-3 w-3 shrink-0 transition-transform duration-200 group-hover:translate-x-1 lg:h-4 lg:w-4"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
        </div>
      </div>

      {/* Bottom Smooth Organic Wave: Light Specialists Band -> Dark .paper-grain (BeforeAfterSection) */}
      <OrganicWaveDivider edge="bottom" surface="white" />
    </section>
  );
}
