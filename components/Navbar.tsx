"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";
import { useBookingModal } from "@/components/BookingModalContext";
import { scrollToHeroSection } from "@/components/SmoothScroll";
import { CLINIC_CONFIG } from "@/config/clinic";

type NavItem =
  | { label: string; kind: "anchor"; href: string }
  | { label: string; kind: "booking" }
  | { label: string; kind: "external"; href: string };

const NAV_COLUMN_LEFT: readonly NavItem[] = [
  { label: "TREATMENTS", kind: "anchor", href: "#services" },
  { label: "OUR DENTISTS", kind: "anchor", href: "#specialists" },
  { label: "CLINICAL RESULTS", kind: "anchor", href: "#results" },
  { label: "HOW IT WORKS", kind: "anchor", href: "#how-it-works" },
];

const NAV_COLUMN_RIGHT: readonly NavItem[] = [
  { label: "BOOK ONLINE", kind: "booking" },
  { label: "FAQ", kind: "anchor", href: "#faq" },
  { label: "LOCATION", kind: "anchor", href: "#location" },
  { label: "WHATSAPP US", kind: "external", href: CLINIC_CONFIG.whatsappUrl },
];

const MENU_LINK_CLASS =
  "font-sans font-black uppercase tracking-tight text-cream hover:text-gold transition-colors text-2xl sm:text-3xl lg:text-[42px] leading-[1.12] text-left lg:whitespace-nowrap focus-visible:outline-none focus-visible:text-gold";

const SOCIAL_ICON_BTN_CLASS =
  "w-10 h-10 rounded-lg border border-cream/30 text-cream hover:border-gold hover:text-gold flex items-center justify-center transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold";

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

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { openBookingModal } = useBookingModal();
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

  const handleLogoClick = (event: MouseEvent<HTMLAnchorElement>) => {
    setMenuOpen(false);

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

  const renderMenuItem = (item: NavItem) => {
    if (item.kind === "booking") {
      return (
        <button
          key={item.label}
          type="button"
          tabIndex={menuOpen ? 0 : -1}
          onClick={() => {
            closeMenu();
            openBookingModal();
          }}
          className={`${MENU_LINK_CLASS} w-fit cursor-pointer`}
        >
          {item.label}
        </button>
      );
    }

    if (item.kind === "external") {
      return (
        <a
          key={item.label}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={menuOpen ? 0 : -1}
          onClick={closeMenu}
          className={`${MENU_LINK_CLASS} w-fit`}
        >
          {item.label}
        </a>
      );
    }

    return (
      <a
        key={item.label}
        href={item.href}
        tabIndex={menuOpen ? 0 : -1}
        onClick={closeMenu}
        className={`${MENU_LINK_CLASS} w-fit`}
      >
        {item.label}
      </a>
    );
  };

  return (
    <>
      {/* Clickable dimmed backdrop below the compact top drawer */}
      <div
        aria-hidden="true"
        onClick={closeMenu}
        className={`fixed inset-0 top-9 z-[44] bg-black/55 backdrop-blur-xs transition-opacity duration-300 ${
          menuOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      />

      <header
        className={`fixed top-9 left-0 right-0 overflow-x-clip transition-colors duration-300 ${
          menuOpen
            ? "pointer-events-auto z-[45]"
            : "pointer-events-none z-40"
        }`}
      >
        <div
          className={`w-full transition-all duration-300 ${
            menuOpen
              ? "paper-grain border-b border-gold/25 bg-ink shadow-2xl"
              : "border-b border-transparent bg-transparent shadow-none"
          }`}
        >
          {/* Top Header Bar */}
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 pt-3 pb-1 sm:gap-3 sm:px-6 lg:px-8">
            {/* Left: Split-Exit Logo Wrapper */}
            <div
              className={`transition-all duration-500 ease-out ${
                isHidden
                  ? "pointer-events-none -translate-x-[150%] opacity-0"
                  : "pointer-events-auto translate-x-0 opacity-100"
              }`}
            >
              <Link
                href="/"
                data-navbar-logo
                onClick={handleLogoClick}
                aria-label="Dentology — Return to Hero"
                className="group inline-flex -rotate-2 cursor-pointer items-center rounded-full border-2 border-ink bg-white px-3.5 py-1.5 shadow-hard-sm transition-transform duration-300 hover:-translate-y-0.5 hover:rotate-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:px-4"
              >
                {!logoError ? (
                  <Image
                    src="/images/dentology-logo.png"
                    alt={CLINIC_CONFIG.name}
                    width={132}
                    height={56}
                    loading="eager"
                    fetchPriority="high"
                    quality={90}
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
              </Link>
            </div>

            {/* Right: Split-Exit Buttons Wrapper */}
            <div
              className={`flex items-center gap-2 transition-all duration-500 ease-out sm:gap-2.5 ${
                isHidden
                  ? "pointer-events-none translate-x-[150%] opacity-0"
                  : "pointer-events-auto translate-x-0 opacity-100"
              }`}
            >
              <button
                type="button"
                onClick={() => {
                  closeMenu();
                  openBookingModal();
                }}
                className={`${
                  menuOpen ? "inline-flex" : "hidden lg:inline-flex"
                } cursor-pointer items-center gap-1.5 rounded-full border-2 border-ink bg-gold px-3.5 py-2 font-heading text-xs font-bold tracking-wide text-ink shadow-hard-sm transition-all duration-200 hover:scale-105 hover:bg-gold-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-bright sm:px-5 sm:py-2.5 sm:text-sm`}
              >
                <span>BOOK NOW</span>
                <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-expanded={menuOpen}
                aria-controls="dentology-nav-drawer"
                aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                className={
                  menuOpen
                    ? "inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-gold/45 bg-ink/90 px-3.5 font-heading text-xs font-semibold tracking-wider text-cream uppercase transition-colors duration-200 hover:border-gold hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:h-11 sm:gap-2 sm:px-4"
                    : "inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border-2 border-ink bg-cream text-ink shadow-hard-sm transition-colors duration-200 hover:border-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold lg:h-11 lg:w-auto lg:gap-2 lg:border lg:border-gold/40 lg:bg-ink/90 lg:px-4 lg:font-heading lg:text-xs lg:font-semibold lg:tracking-wider lg:text-cream lg:uppercase lg:shadow-none lg:backdrop-blur-md lg:hover:text-gold"
                }
              >
                {menuOpen ? (
                  <>
                    <X
                      className="h-4 w-4 text-gold"
                      aria-hidden="true"
                    />
                    <span>Close</span>
                  </>
                ) : (
                  <>
                    <Menu
                      className="h-5 w-5 text-ink lg:h-4 lg:w-4 lg:text-gold"
                      aria-hidden="true"
                    />
                    <span className="hidden lg:inline">Menu</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Compact Full-Width Dark .paper-grain Navigation Drawer */}
          <div
            id="dentology-nav-drawer"
            aria-hidden={!menuOpen}
            data-lenis-prevent
            className={`overflow-hidden transition-all duration-300 ease-out ${
              menuOpen
                ? "pointer-events-auto max-h-[calc(100vh-110px)] overflow-y-auto opacity-100"
                : "pointer-events-none max-h-0 opacity-0"
            }`}
          >
            <nav
              aria-label="Primary clinic navigation"
              className="mx-auto max-w-6xl px-5 pt-4 pb-8 sm:px-8 sm:pt-6 sm:pb-10"
            >
              <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-8">
                {/* Two Balanced Uppercase Navigation Columns (4 + 4) */}
                <div className="grid grid-cols-1 gap-x-10 gap-y-2 sm:grid-cols-[max-content_max-content] sm:gap-y-2.5 md:gap-x-14 lg:gap-x-20">
                  <div className="flex flex-col gap-2 sm:gap-2.5">
                    {NAV_COLUMN_LEFT.map(renderMenuItem)}
                  </div>

                  <div className="flex flex-col gap-2 sm:gap-2.5">
                    {NAV_COLUMN_RIGHT.map(renderMenuItem)}
                  </div>
                </div>

                {/* Compact Square Outlined Social Icons (Bottom-Right beside Column 2 on Desktop) */}
                <div className="flex shrink-0 items-center gap-2.5 pt-1 sm:pt-0">
                  <a
                    href={CLINIC_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={menuOpen ? 0 : -1}
                    onClick={closeMenu}
                    aria-label="Follow Dentology on Instagram"
                    title={`Instagram (${CLINIC_CONFIG.instagram})`}
                    className={SOCIAL_ICON_BTN_CLASS}
                  >
                    <InstagramIcon className="h-4 w-4" />
                  </a>

                  <a
                    href={CLINIC_CONFIG.tiktokUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={menuOpen ? 0 : -1}
                    onClick={closeMenu}
                    aria-label="Dentology on TikTok"
                    title="TikTok (@dentologydc)"
                    className={SOCIAL_ICON_BTN_CLASS}
                  >
                    <TikTokIcon className="h-4 w-4" />
                  </a>

                  <a
                    href={CLINIC_CONFIG.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={menuOpen ? 0 : -1}
                    onClick={closeMenu}
                    aria-label={`Chat with ${CLINIC_CONFIG.name} on WhatsApp`}
                    title={`WhatsApp (${CLINIC_CONFIG.phone})`}
                    className={SOCIAL_ICON_BTN_CLASS}
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </nav>
          </div>
        </div>
      </header>
    </>
  );
}
