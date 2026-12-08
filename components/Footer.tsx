"use client";

import Image from "next/image";
import { ArrowUp, Phone } from "lucide-react";
import { CLINIC_CONFIG } from "@/config/clinic";
import footerMascotImage from "@/public/images/footer-mascot.webp";

function DentologyEmblem({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 92 80"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient
          id="footer-dentology-gold"
          x1="24"
          y1="10"
          x2="78"
          y2="72"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#F1DFB8" />
          <stop offset="48%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#C19724" />
        </linearGradient>
        <linearGradient
          id="footer-dentology-swoosh"
          x1="8"
          y1="7"
          x2="62"
          y2="37"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FBF6EE" />
          <stop offset="55%" stopColor="#E8C473" />
          <stop offset="100%" stopColor="#D4AF37" />
        </linearGradient>
      </defs>

      {/* Gold Dentology molar contour */}
      <path
        d="M 52 16 C 58 16, 63 11.5, 70 12.5 C 79 13.8, 83.5 23, 81.5 34.5 C 79.8 44, 73.5 51, 70.5 60 C 68.5 66.5, 65 72.5, 59.5 72.5 C 54.5 72.5, 53 66.5, 51.5 60 C 50.5 55.5, 49.5 53, 47.5 53 C 45.5 53, 44.2 55.8, 42.8 60 C 40.8 66, 38.5 70.5, 33.8 70 C 28.5 69.4, 26.5 62.5, 26.5 55 C 26.5 47, 25.5 38.5, 26.5 29.5 C 27.8 18.5, 33.5 9.5, 42 9.5 C 47.2 9.5, 48.5 16, 52 16 Z"
        stroke="url(#footer-dentology-gold)"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Signature diagonal swoosh across upper-left crown */}
      <path
        d="M 8 7 C 19 24, 37 33.5, 62 37 C 40 30.5, 23 20.5, 8 7 Z"
        fill="url(#footer-dentology-swoosh)"
        stroke="#111827"
        strokeWidth="2.4"
        strokeLinejoin="round"
        paintOrder="stroke"
      />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

const NAV_COLUMN_LEFT = [
  { label: "TREATMENTS", href: "#services" },
  { label: "OUR DENTISTS", href: "#specialists" },
  { label: "CLINICAL RESULTS", href: "#results" },
  { label: "HOW IT WORKS", href: "#how-it-works" },
] as const;

const NAV_COLUMN_RIGHT = [
  { label: "BOOK ONLINE", href: "#book", external: false },
  { label: "FAQ", href: "#faq", external: false },
  { label: "LOCATION", href: "#book", external: false },
  { label: "WHATSAPP US", href: CLINIC_CONFIG.whatsappUrl, external: true },
] as const;

const NAV_LINK_CLASS =
  "text-sm md:text-base font-bold uppercase tracking-[0.12em] text-cream hover:text-gold transition-colors focus-visible:outline-none focus-visible:text-gold";

const UTILITY_BTN_CLASS =
  "w-10 h-10 rounded-full border border-cream/35 text-cream/90 hover:border-gold hover:text-gold transition-colors flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold";

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="paper-grain bg-ink pt-20 pb-12 text-cream md:pt-28 md:pb-14">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        {/* Main 3-Column Editorial Row */}
        <div className="grid grid-cols-1 items-center gap-14 md:gap-16 lg:grid-cols-[1fr_auto_1fr] lg:gap-12">
          {/* Left — Bold Brand Lockup directly on dark grainy canvas */}
          <div className="flex justify-center lg:justify-start">
            <button
              type="button"
              onClick={handleScrollToTop}
              aria-label={`${CLINIC_CONFIG.name} — Scroll to top`}
              className="group inline-flex cursor-pointer flex-col items-center gap-3 text-center transition-opacity hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-4 focus-visible:ring-offset-ink"
            >
              <DentologyEmblem className="h-14 w-auto transition-transform duration-300 group-hover:-translate-y-0.5 md:h-16" />
              <span className="font-serif text-2xl font-bold tracking-[0.14em] text-cream uppercase md:text-3xl">
                DENTOLOGY
              </span>
            </button>
          </div>

          {/* Center — Two Bold Navigation Columns */}
          <nav
            aria-label="Footer navigation"
            className="mx-auto grid grid-cols-2 gap-12 sm:gap-16 lg:gap-24"
          >
            <div className="flex flex-col space-y-4">
              {NAV_COLUMN_LEFT.map((item) => (
                <a key={item.label} href={item.href} className={NAV_LINK_CLASS}>
                  {item.label}
                </a>
              ))}
            </div>

            <div className="flex flex-col space-y-4">
              {NAV_COLUMN_RIGHT.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  className={NAV_LINK_CLASS}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </nav>

          {/* Right — 3D Smiling Tooth Mascot */}
          <div className="flex justify-center lg:justify-end">
            <Image
              src={footerMascotImage}
              alt="Dentology smiling 3D tooth mascot giving a thumbs up"
              width={180}
              height={180}
              className="w-36 md:w-44 h-auto object-contain drop-shadow-xl mx-auto lg:ml-auto lg:mr-0"
            />
          </div>
        </div>

        {/* Bottom Utility Bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-6 border-t border-cream/10 pt-8 pr-16 sm:flex-row md:mt-24">
          {/* Left — Copyright & Address */}
          <div className="space-y-1 text-center text-xs text-cream/70 sm:text-left">
            <p>&copy; 2026 Dentology Dental Clinic. All rights reserved.</p>
            <p>Flat No. 6-B, Arbab Plaza, Board Bazar, Peshawar</p>
          </div>

          {/* Right — Circular Outlined Action Icons */}
          <div className="flex items-center gap-3">
            <a
              href={CLINIC_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow Dentology on Instagram"
              title={`Instagram (${CLINIC_CONFIG.instagram})`}
              className={UTILITY_BTN_CLASS}
            >
              <InstagramIcon className="h-4 w-4" />
            </a>

            <a
              href={CLINIC_CONFIG.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow Dentology on Facebook"
              title="Dentology on Facebook"
              className={UTILITY_BTN_CLASS}
            >
              <FacebookIcon className="h-4 w-4" />
            </a>

            <a
              href={`tel:${CLINIC_CONFIG.phoneInternational}`}
              aria-label={`Call ${CLINIC_CONFIG.name} at ${CLINIC_CONFIG.phone}`}
              title={`Call ${CLINIC_CONFIG.phone}`}
              className={UTILITY_BTN_CLASS}
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={handleScrollToTop}
              aria-label="Scroll to top"
              title="Back to top"
              className={`${UTILITY_BTN_CLASS} cursor-pointer`}
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
