"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight, Clock, MapPin, Menu, Phone, X } from "lucide-react";
import { CLINIC_CONFIG } from "@/config/clinic";

const NAV_LINKS = [
  { label: "Treatments & Estimates", href: "#services", index: "01" },
  { label: "Our Specialists", href: "#specialists", index: "02" },
  { label: "Results", href: "#results", index: "03" },
  { label: "How It Works", href: "#how-it-works", index: "04" },
  { label: "Patient FAQ", href: "#faq", index: "05" },
  { label: "Book Appointment", href: "#book", index: "06" },
] as const;

export default function Navbar() {
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;

      if (menuOpen || currentY <= 60) {
        setHidden(false);
        lastScrollY.current = currentY;
        return;
      }

      const delta = currentY - lastScrollY.current;
      if (Math.abs(delta) < 8) {
        return;
      }

      setHidden(delta > 0);
      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);
  const isHidden = hidden && !menuOpen;

  return (
    <header className="pointer-events-none fixed top-11 left-0 right-0 z-40 overflow-x-clip">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-1 sm:px-6 lg:px-8">
        {/* Left: Split-Exit Logo Wrapper */}
        <div
          className={`transition-all duration-500 ease-out ${
            isHidden
              ? "pointer-events-none -translate-x-[150%] opacity-0"
              : "pointer-events-auto translate-x-0 opacity-100"
          }`}
        >
          <a
            href="#"
            aria-label={`${CLINIC_CONFIG.name} — Back to top`}
            className="group inline-flex -rotate-2 items-center rounded-full border-2 border-ink bg-white px-3.5 py-1.5 shadow-hard-sm transition-transform duration-300 hover:rotate-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:px-4"
          >
            {!logoError ? (
              <Image
                src="/images/dentology-logo.png"
                alt={CLINIC_CONFIG.name}
                width={132}
                height={56}
                priority
                onError={() => setLogoError(true)}
                className="h-8 w-auto object-contain sm:h-9"
              />
            ) : (
              <span className="flex flex-col leading-none">
                <span className="font-heading text-base font-extrabold tracking-tight text-ink sm:text-lg">
                  dentology<span className="text-gold">.</span>
                </span>
                <span className="text-[9px] font-medium tracking-wider text-ink-2/75 uppercase">
                  Dental Clinic
                </span>
              </span>
            )}
          </a>
        </div>

        {/* Right: Split-Exit Buttons Wrapper (BOOK NOW + MENU) */}
        <div
          className={`flex items-center gap-2 transition-all duration-500 ease-out sm:gap-2.5 ${
            isHidden
              ? "pointer-events-none translate-x-[150%] opacity-0"
              : "pointer-events-auto translate-x-0 opacity-100"
          }`}
        >
          <a
            href="#book"
            onClick={closeMenu}
            className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-gold px-4 py-2 font-heading text-xs font-bold tracking-wide text-ink shadow-hard-sm transition-all duration-200 hover:scale-105 hover:bg-gold-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-bright sm:px-5 sm:py-2.5 sm:text-sm"
          >
            <span>BOOK NOW</span>
            <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="dentology-nav-drawer"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 items-center gap-2 rounded-full border border-gold/40 bg-ink/90 px-3.5 font-heading text-xs font-semibold tracking-wider text-cream uppercase backdrop-blur-md transition-colors duration-200 hover:border-gold hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:h-11 sm:px-4"
          >
            {menuOpen ? (
              <X className="h-4 w-4 text-gold" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4 text-gold" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">{menuOpen ? "Close" : "Menu"}</span>
          </button>
        </div>
      </div>

      {/* Full-width blurred obsidian charcoal slide-down drawer */}
      <div
        id="dentology-nav-drawer"
        aria-hidden={!menuOpen}
        className={`mt-3 overflow-hidden transition-all duration-300 ease-out ${
          menuOpen
            ? "pointer-events-auto max-h-[85vh] opacity-100"
            : "pointer-events-none max-h-0 opacity-0"
        }`}
      >
        <nav
          aria-label="Primary clinic navigation"
          className="border-y border-gold/25 bg-ink/95 backdrop-blur-md shadow-2xl"
        >
          <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
              <ul className="divide-y divide-gold/15">
                {NAV_LINKS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      tabIndex={menuOpen ? 0 : -1}
                      onClick={closeMenu}
                      className="group flex items-center justify-between py-3.5 transition-colors hover:text-gold"
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="numeric-tabular text-xs font-semibold tracking-widest text-gold/80">
                          {item.index}
                        </span>
                        <span className="font-heading text-xl font-bold tracking-tight text-cream transition-colors group-hover:text-gold sm:text-2xl">
                          {item.label}
                        </span>
                      </span>
                      <ArrowRight
                        className="h-5 w-5 text-gold/60 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-gold"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>

              <div className="rounded-2xl border border-gold/25 bg-ink-2/70 p-5 sm:p-6">
                <p className="text-[11px] font-semibold tracking-[0.2em] text-gold uppercase">
                  {CLINIC_CONFIG.name}
                </p>
                <p className="mt-1 font-editorial text-lg text-gold-soft">
                  {CLINIC_CONFIG.tagline}
                </p>

                <div className="mt-4 space-y-2.5 text-sm text-cream/85">
                  <p className="flex items-start gap-2.5">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                      aria-hidden="true"
                    />
                    <span>{CLINIC_CONFIG.address}</span>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Clock
                      className="h-4 w-4 shrink-0 text-gold"
                      aria-hidden="true"
                    />
                    <span>{CLINIC_CONFIG.hours}</span>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Phone
                      className="h-4 w-4 shrink-0 text-gold"
                      aria-hidden="true"
                    />
                    <a
                      href={`tel:${CLINIC_CONFIG.phoneInternational}`}
                      tabIndex={menuOpen ? 0 : -1}
                      className="numeric-tabular font-semibold text-cream hover:text-gold"
                    >
                      {CLINIC_CONFIG.phone}
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
