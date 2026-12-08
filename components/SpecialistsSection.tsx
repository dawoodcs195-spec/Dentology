"use client";

import type { MouseEvent } from "react";
import Image from "next/image";
import { ArrowRight, GraduationCap, ShieldCheck } from "lucide-react";
import { CLINIC_CONFIG, type Specialist } from "@/config/clinic";

function getDoctorLastName(name: string): string {
  const parts = name.trim().split(/\s+/);
  return parts[parts.length - 1] || name;
}

export default function SpecialistsSection() {
  const handleSelectDoctor = (
    event: MouseEvent<HTMLAnchorElement>,
    specialist: Specialist
  ) => {
    event.preventDefault();

    const params = new URLSearchParams(window.location.search);
    params.set("doctor", specialist.fullName);
    const nextUrl = `${window.location.pathname}?${params.toString()}#book`;
    window.history.replaceState(null, "", nextUrl);

    try {
      window.sessionStorage.setItem(
        "dentology:selected-doctor",
        specialist.fullName
      );
    } catch {
      // Ignore storage quota / private mode restrictions
    }

    window.dispatchEvent(
      new CustomEvent("dentology:select-doctor", {
        detail: {
          id: specialist.id,
          name: specialist.name,
          fullName: specialist.fullName,
        },
      })
    );

    const bookTarget = document.getElementById("book");
    if (bookTarget) {
      bookTarget.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="specialists"
      aria-labelledby="specialists-heading"
      className="relative scroll-mt-24 bg-white py-20 text-ink sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-cream px-4 py-1.5 text-[11px] font-bold tracking-[0.2em] text-ink uppercase">
            <GraduationCap className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            <span>ACADEMIC DENTAL FACULTY • BOARD, PESHAWAR</span>
          </p>

          <h2
            id="specialists-heading"
            className="mt-5 font-heading text-3xl font-extrabold tracking-tight text-ink sm:text-4xl lg:text-[2.85rem] lg:leading-[1.08]"
          >
            Led by University{" "}
            <span className="font-editorial font-normal text-ink underline decoration-gold decoration-2 underline-offset-8">
              Assistant Professors
            </span>
          </h2>

          <p className="mt-4 text-base leading-relaxed text-ink-2/80 sm:text-lg">
            Every consultation and procedure is performed directly by senior
            postgraduate dental faculty.
          </p>
        </div>

        {/* 3 Equal-Height Editorial Specialist Cards */}
        <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-3 lg:gap-8">
          {CLINIC_CONFIG.specialists.map((specialist, index) => {
            const lastName = getDoctorLastName(specialist.name);
            const credentials = specialist.credentials
              .split(",")
              .map((item) => item.trim())
              .filter(Boolean);

            return (
              <article
                key={specialist.id}
                className="paper-grain group flex h-full flex-col rounded-3xl border-2 border-ink bg-cream p-5 shadow-hard transition-transform duration-300 hover:-translate-y-1.5 sm:p-6"
              >
                {/* Uniform Head-and-Shoulders Real Portrait Frame */}
                <div className="relative aspect-[4/4.2] w-full overflow-hidden rounded-2xl border-2 border-ink bg-ink">
                  <Image
                    src={specialist.image}
                    alt={`${specialist.fullName} — ${CLINIC_CONFIG.name}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />

                  {/* Subtle top & bottom gradient scrims for crisp overlay legibility */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-ink/55 to-transparent"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-ink/50 to-transparent"
                  />

                  {/* Frame Index + Faculty Badge */}
                  <div className="pointer-events-none absolute inset-x-3.5 top-3.5 flex items-center justify-between">
                    <span className="numeric-tabular rounded-full border border-gold/45 bg-ink/80 px-2.5 py-0.5 text-[11px] font-semibold tracking-[0.18em] text-gold-soft backdrop-blur-sm">
                      0{index + 1}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full border border-gold/45 bg-ink/80 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-gold uppercase backdrop-blur-sm">
                      <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                      Faculty
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="mt-5 flex flex-1 flex-col">
                  {/* Warm Gold Academic Rank Pill */}
                  <div>
                    <span className="inline-flex items-center rounded-full border border-ink/20 bg-gold-soft px-3.5 py-1 text-[11px] font-bold tracking-[0.14em] text-ink uppercase">
                      {specialist.title}
                    </span>
                  </div>

                  {/* Doctor Name */}
                  <h3 className="mt-3.5 font-heading text-2xl font-extrabold tracking-tight text-ink">
                    {specialist.name}
                  </h3>

                  {/* Credentials List */}
                  <p className="mt-1.5 text-xs font-semibold leading-relaxed tracking-wide text-ink-2/75">
                    {specialist.credentials}
                  </p>

                  {/* Scannable Degree Chips */}
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {credentials.map((cred) => (
                      <span
                        key={cred}
                        className="rounded-md border border-ink/15 bg-white px-2 py-0.5 text-[11px] font-semibold text-ink-2"
                      >
                        {cred}
                      </span>
                    ))}
                  </div>

                  {/* Clinical Focus */}
                  <div className="mt-4 border-t border-ink/15 pt-4">
                    <p className="text-[10px] font-bold tracking-[0.18em] text-ink-2/60 uppercase">
                      Clinical Focus
                    </p>
                    <p className="mt-1 text-sm leading-relaxed font-medium text-ink-2">
                      {specialist.focus}
                    </p>
                  </div>

                  {/* Bottom-Aligned Charcoal Black CTA */}
                  <div className="mt-auto pt-6">
                    <a
                      href={`/?doctor=${encodeURIComponent(specialist.fullName)}#book`}
                      onClick={(event) => handleSelectDoctor(event, specialist)}
                      className="inline-flex w-full items-center justify-between rounded-full border-2 border-ink bg-ink px-5 py-3 font-heading text-xs font-bold tracking-[0.12em] text-cream uppercase shadow-hard-sm transition-all duration-200 hover:bg-gold hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                    >
                      <span>BOOK WITH DR. {lastName.toUpperCase()}</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
