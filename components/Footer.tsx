"use client";

import { useEffect, useId, useRef, type MouseEvent } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowUp, Phone } from "lucide-react";
import { useBookingModal } from "@/components/BookingModalContext";
import InteractiveMascot from "@/components/InteractiveMascot";
import { scrollToHeroSection } from "@/components/SmoothScroll";
import { CLINIC_CONFIG } from "@/config/clinic";
import {
  animateStaggerReveal,
  gsap,
  prefersReducedMotion,
  registerMotionPlugins,
} from "@/lib/animations";
import footerMascotImage from "@/public/images/footer-mascot.webp";

function DentologyEmblem({ className }: { className?: string }) {
  const uid = useId();
  const goldGradientId = `${uid}-gold`;
  const swooshGradientId = `${uid}-swoosh`;

  return (
    <svg
      viewBox="0 0 92 80"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient
          id={goldGradientId}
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
          id={swooshGradientId}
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
        stroke={`url(#${goldGradientId})`}
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Signature diagonal swoosh across upper-left crown */}
      <path
        d="M 8 7 C 19 24, 37 33.5, 62 37 C 40 30.5, 23 20.5, 8 7 Z"
        fill={`url(#${swooshGradientId})`}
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

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2Zm5.8 14.01c-.25.7-1.44 1.34-2 1.42-.51.08-1.15.11-1.86-.12-.43-.14-.99-.32-1.7-.63-2.99-1.29-4.94-4.3-5.09-4.5-.15-.2-1.22-1.62-1.22-3.09 0-1.47.77-2.2 1.04-2.5.27-.3.6-.37.8-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.25.6.84 2.06.92 2.21.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.45.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.66 2.06 1.14 1.02 2.1 1.34 2.4 1.49.3.15.47.12.65-.08.17-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.35.07.12.07.72-.18 1.42Z" />
    </svg>
  );
}

function DeveloperCreditSignature({ className }: { className?: string }) {
  return (
    <div
      className={`flex items-baseline justify-center gap-2 ${className ?? ""}`}
    >
      <span className="text-xs text-cream/70">
        {CLINIC_CONFIG.developerCredit.label}
      </span>
      <a
        href={CLINIC_CONFIG.developerCredit.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${CLINIC_CONFIG.developerCredit.name} on LinkedIn`}
        className="font-serif text-xl tracking-wide text-cream italic underline decoration-cream/30 underline-offset-4 transition-colors hover:text-gold hover:decoration-gold focus-visible:outline-none focus-visible:text-gold sm:text-2xl"
      >
        {CLINIC_CONFIG.developerCredit.name}
      </a>
    </div>
  );
}

const NAV_COLUMN_LEFT = [
  { label: "TREATMENTS", href: "#services" },
  { label: "OUR DENTISTS", href: "#specialists" },
  { label: "CLINICAL RESULTS", href: "#results" },
  { label: "HOW IT WORKS", href: "#how-it-works" },
] as const;

const NAV_COLUMN_RIGHT = [
  { label: "BOOK ONLINE", href: null, external: false },
  { label: "FAQ", href: "#faq", external: false },
  { label: "LOCATION", href: "#location", external: false },
  { label: "WHATSAPP US", href: CLINIC_CONFIG.whatsappUrl, external: true },
] as const;

const DESKTOP_LINK_CLASS =
  "font-sans font-black uppercase tracking-tight text-cream hover:text-gold transition-colors text-[24px] xl:text-[32px] leading-[1.12] text-left whitespace-nowrap w-fit focus-visible:outline-none focus-visible:text-gold";

const MOBILE_LINK_CLASS =
  "font-sans font-black uppercase tracking-tight text-cream hover:text-gold transition-colors text-[15px] sm:text-lg leading-snug text-center focus-visible:outline-none focus-visible:text-gold";

const DESKTOP_ICON_BTN_CLASS =
  "w-10 h-10 rounded-lg border border-cream/30 text-cream hover:border-gold hover:text-gold flex items-center justify-center transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold";

const MOBILE_SOCIAL_BTN_CLASS =
  "w-10 h-10 rounded-xl border border-cream/35 text-cream hover:border-gold hover:text-gold flex items-center justify-center transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold";

const MOBILE_TOP_BTN_CLASS =
  "w-10 h-10 rounded-full border border-cream/35 text-cream hover:border-gold hover:text-gold flex items-center justify-center transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold";

export default function Footer() {
  const pathname = usePathname();
  const router = useRouter();
  const { openBookingModal } = useBookingModal();
  const footerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    registerMotionPlugins();

    const footer = footerRef.current;
    if (!footer || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const mobileCols = footer.querySelectorAll("[data-footer-mobile-col]");
      if (mobileCols.length) {
        animateStaggerReveal(mobileCols, {
          trigger: footer,
          y: 26,
          duration: 0.78,
          stagger: 0.09,
          start: "top 92%",
        });
      }

      const desktopCols = footer.querySelectorAll("[data-footer-desktop-col]");
      if (desktopCols.length) {
        animateStaggerReveal(desktopCols, {
          trigger: footer,
          y: 30,
          duration: 0.8,
          stagger: 0.1,
          start: "top 92%",
        });
      }

      const bottomBar = footer.querySelectorAll("[data-footer-bottom]");
      if (bottomBar.length) {
        animateStaggerReveal(bottomBar, {
          trigger: footer,
          y: 18,
          duration: 0.72,
          delay: 0.22,
          start: "top 92%",
        });
      }
    }, footer);

    return () => ctx.revert();
  }, []);

  const handleScrollToTop = () => {
    if (window.location.hash) {
      window.history.replaceState(null, "", pathname || "/");
    }
    scrollToHeroSection();
  };

  const handleLogoClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (pathname === "/") {
      event.preventDefault();
      if (window.location.hash) {
        window.history.replaceState(null, "", "/");
      }
      scrollToHeroSection();
      return;
    }

    event.preventDefault();
    router.push("/");
  };

  return (
    <footer
      ref={footerRef}
      className="paper-grain bg-ink pt-12 pb-6 text-cream sm:pt-16 lg:pt-24 lg:pb-8"
    >
      {/* Mobile & Tablet Centered Footer Layout (< lg) */}
      <div className="mx-auto max-w-md px-4 sm:max-w-lg sm:px-6 lg:hidden">
        {/* Centered Brand Lockup */}
        <div
          data-footer-mobile-col
          className="flex flex-col items-center text-center will-change-transform"
        >
          <Link
            href="/"
            onClick={handleLogoClick}
            aria-label="Dentology — Return to Hero"
            className="group inline-flex cursor-pointer flex-col items-center transition-opacity hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-4 focus-visible:ring-offset-ink"
          >
            <DentologyEmblem className="mx-auto h-11 w-11 transition-transform duration-300 group-hover:-translate-y-0.5" />
            <span className="mt-2 text-center font-serif text-2xl font-bold tracking-wider text-cream uppercase sm:text-3xl">
              DENTOLOGY
            </span>
          </Link>
        </div>

        {/* Centered 2-Column Bold Links */}
        <nav
          data-footer-mobile-col
          aria-label="Mobile footer navigation"
          className="mx-auto mt-7 grid max-w-sm grid-cols-2 gap-x-5 gap-y-2.5 text-center will-change-transform"
        >
          <div className="flex flex-col items-center gap-2.5">
            {NAV_COLUMN_LEFT.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={MOBILE_LINK_CLASS}
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex flex-col items-center gap-2.5">
            {NAV_COLUMN_RIGHT.map((item) =>
              item.href ? (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  className={MOBILE_LINK_CLASS}
                >
                  {item.label}
                </a>
              ) : (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => openBookingModal()}
                  className={`${MOBILE_LINK_CLASS} cursor-pointer`}
                >
                  {item.label}
                </button>
              )
            )}
          </div>
        </nav>

        {/* Centered 3D Tooth Mascot */}
        <div
          data-footer-mobile-col
          className="my-7 flex justify-center will-change-transform"
        >
          <InteractiveMascot
            src={footerMascotImage}
            alt="Dentology 3D smiling tooth mascot giving a thumbs up"
            variant="dark"
            sizes="(min-width: 640px) 240px, 208px"
            className="mx-auto"
            imageClassName="h-auto w-52 sm:w-60"
          />
        </div>

        {/* Centered Copyright, Clinic Info, Signature & Action Row */}
        <div data-footer-bottom className="will-change-transform">
          <div className="space-y-1.5 px-4 text-center">
            <p className="mx-auto max-w-xs text-xs leading-relaxed text-cream/85">
              &copy; 2026 Copyright Dentology Dental Clinic. All rights
              reserved.
            </p>
            <a
              href={`mailto:${CLINIC_CONFIG.email}`}
              className="block text-xs text-cream/65 transition-colors hover:text-gold"
            >
              {CLINIC_CONFIG.email}
            </a>
          </div>

          <DeveloperCreditSignature className="mt-5" />

          {/* Social & Back-to-Top Row (pb-16 clears floating WhatsApp FAB) */}
          <div className="mt-5 flex items-center justify-center gap-3 pb-16">
            <a
              href={CLINIC_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow Dentology on Instagram"
              title={`Instagram (${CLINIC_CONFIG.instagram})`}
              className={MOBILE_SOCIAL_BTN_CLASS}
            >
              <InstagramIcon className="h-4 w-4" />
            </a>

            <a
              href={CLINIC_CONFIG.tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Dentology on TikTok"
              title="TikTok (@dentologydc)"
              className={MOBILE_SOCIAL_BTN_CLASS}
            >
              <TikTokIcon className="h-4 w-4" />
            </a>

            <a
              href={CLINIC_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Chat with ${CLINIC_CONFIG.name} on WhatsApp`}
              title={`WhatsApp (${CLINIC_CONFIG.phone})`}
              className={MOBILE_SOCIAL_BTN_CLASS}
            >
              <WhatsAppIcon className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={handleScrollToTop}
              aria-label="Scroll to top"
              title="Back to top"
              className={MOBILE_TOP_BTN_CLASS}
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Desktop 3-Column Editorial Footer Layout (lg: — Preserved) */}
      <div className="mx-auto hidden max-w-7xl px-8 lg:block">
        <div className="flex items-center justify-between gap-6 xl:gap-8">
          {/* Left — Brand Lockup, Tagline & Social Buttons (Instagram, TikTok, WhatsApp) */}
          <div
            data-footer-desktop-col
            className="flex shrink-0 flex-col items-start text-left will-change-transform"
          >
            <Link
              href="/"
              onClick={handleLogoClick}
              aria-label="Dentology — Return to Hero"
              className="group inline-flex cursor-pointer flex-col items-start gap-2.5 transition-opacity hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-4 focus-visible:ring-offset-ink"
            >
              <DentologyEmblem className="h-14 w-auto transition-transform duration-300 group-hover:-translate-y-0.5" />
              <span className="font-serif text-3xl font-bold tracking-[0.14em] text-cream uppercase">
                DENTOLOGY
              </span>
            </Link>

            <p className="mt-2.5 max-w-[260px] text-sm leading-relaxed tracking-wide text-gold-soft/90">
              {CLINIC_CONFIG.tagline}
            </p>

            {/* Square Outlined Social Buttons (Matching Navbar Menu) */}
            <div className="mt-5 flex items-center gap-2.5">
              <a
                href={CLINIC_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Dentology on Instagram"
                title={`Instagram (${CLINIC_CONFIG.instagram})`}
                className={DESKTOP_ICON_BTN_CLASS}
              >
                <InstagramIcon className="h-4 w-4" />
              </a>

              <a
                href={CLINIC_CONFIG.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Dentology on TikTok"
                title="TikTok (@dentologydc)"
                className={DESKTOP_ICON_BTN_CLASS}
              >
                <TikTokIcon className="h-4 w-4" />
              </a>

              <a
                href={CLINIC_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Chat with ${CLINIC_CONFIG.name} on WhatsApp`}
                title={`WhatsApp (${CLINIC_CONFIG.phone})`}
                className={DESKTOP_ICON_BTN_CLASS}
              >
                <WhatsAppIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Center — Bold 4 + 4 Uppercase Display Navigation Links */}
          <nav
            data-footer-desktop-col
            aria-label="Footer navigation"
            className="grid grid-cols-[max-content_max-content] gap-x-8 gap-y-2.5 will-change-transform xl:gap-x-12"
          >
            <div className="flex flex-col gap-2.5">
              {NAV_COLUMN_LEFT.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className={DESKTOP_LINK_CLASS}
                >
                  {item.label}
                </a>
              ))}
            </div>

            <div className="flex flex-col gap-2.5">
              {NAV_COLUMN_RIGHT.map((item) =>
                item.href ? (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    className={DESKTOP_LINK_CLASS}
                  >
                    {item.label}
                  </a>
                ) : (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => openBookingModal()}
                    className={`${DESKTOP_LINK_CLASS} cursor-pointer`}
                  >
                    {item.label}
                  </button>
                )
              )}
            </div>
          </nav>

          {/* Right — 3D Dentology Tooth Mascot */}
          <div
            data-footer-desktop-col
            className="flex shrink-0 justify-end will-change-transform"
          >
            <InteractiveMascot
              src={footerMascotImage}
              alt="Dentology 3D smiling tooth mascot giving a thumbs up"
              variant="dark"
              sizes="(min-width: 1280px) 320px, 288px"
              imageClassName="h-auto w-72 xl:w-80"
            />
          </div>
        </div>

        {/* Desktop Bottom Copyright, Developer Signature & Utility Bar */}
        <div
          data-footer-bottom
          className="mt-16 flex items-center justify-between gap-6 border-t border-cream/10 pt-6 pr-16 will-change-transform"
        >
          {/* Left — Copyright & Clinic Email */}
          <div className="space-y-1 text-left text-xs text-cream/70">
            <p>&copy; 2026 Dentology Dental Clinic. All rights reserved.</p>
            <a
              href={`mailto:${CLINIC_CONFIG.email}`}
              className="block text-xs text-cream/70 transition-colors hover:text-gold"
            >
              {CLINIC_CONFIG.email}
            </a>
          </div>

          {/* Center — Clickable Developer Signature */}
          <DeveloperCreditSignature />

          {/* Right — Direct Call & Back-to-Top Controls */}
          <div className="flex items-center gap-2.5">
            <a
              href={`tel:${CLINIC_CONFIG.phoneInternational}`}
              aria-label={`Call ${CLINIC_CONFIG.name} at ${CLINIC_CONFIG.phone}`}
              title={`Call ${CLINIC_CONFIG.phone}`}
              className={DESKTOP_ICON_BTN_CLASS}
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={handleScrollToTop}
              aria-label="Scroll to top"
              title="Back to top"
              className={`${DESKTOP_ICON_BTN_CLASS} cursor-pointer`}
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
