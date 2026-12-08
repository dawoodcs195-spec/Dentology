"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Clock, MapPin, Phone, Star } from "lucide-react";
import { CLINIC_CONFIG } from "@/config/clinic";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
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

const QUICK_LINKS = [
  { label: "Treatments", href: "#services" },
  { label: "Specialists", href: "#specialists" },
  { label: "Results", href: "#results" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "FAQ", href: "#faq" },
  { label: "Book Now", href: "#book" },
] as const;

export default function Footer() {
  const [logoError, setLogoError] = useState(false);

  return (
    <footer className="paper-grain relative border-t border-gold/25 bg-ink pt-16 pb-24 text-cream sm:pb-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-px w-3/4 -translate-x-1/2 bg-gradient-to-r from-transparent via-gold/60 to-transparent"
      />

      <div className="mx-auto flex max-w-4xl flex-col items-center px-5 text-center sm:px-6 lg:px-8">
        {/* Crisp White Pill Logo */}
        <a
          href="#"
          aria-label={`${CLINIC_CONFIG.name} — Back to top`}
          className="inline-flex items-center rounded-full border-2 border-ink bg-white px-5 py-2 shadow-hard-gold-sm transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          {!logoError ? (
            <Image
              src="/images/dentology-logo.png"
              alt={CLINIC_CONFIG.name}
              width={156}
              height={66}
              onError={() => setLogoError(true)}
              className="h-10 w-auto object-contain"
            />
          ) : (
            <span className="font-heading text-lg font-extrabold tracking-tight text-ink">
              dentology<span className="text-gold">.</span>
            </span>
          )}
        </a>

        <p className="mt-4 text-xs font-semibold tracking-[0.22em] text-gold uppercase">
          {CLINIC_CONFIG.tagline}
        </p>

        {/* Address, Hours & Contact */}
        <div className="mt-6 flex flex-col items-center gap-2.5 text-sm text-cream/80">
          <p className="inline-flex items-center gap-2">
            <MapPin className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
            <span>{CLINIC_CONFIG.address}</span>
          </p>
          <p className="inline-flex items-center gap-2">
            <Clock className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
            <span>{CLINIC_CONFIG.hours}</span>
          </p>
        </div>

        {/* Social & Direct Links */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <a
            href={`tel:${CLINIC_CONFIG.phoneInternational}`}
            className="numeric-tabular inline-flex items-center gap-2 rounded-full border border-gold/30 bg-ink-2 px-4 py-2 text-xs font-semibold text-cream transition-colors hover:border-gold hover:text-gold"
          >
            <Phone className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            <span>{CLINIC_CONFIG.phone}</span>
          </a>

          <a
            href={CLINIC_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-ink-2 px-4 py-2 text-xs font-semibold text-cream transition-colors hover:border-gold hover:text-gold"
          >
            <InstagramIcon className="h-3.5 w-3.5 text-gold" />
            <span>{CLINIC_CONFIG.instagram}</span>
          </a>

          <Link
            href="/review"
            className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-gold/15 px-4 py-2 text-xs font-bold text-gold-soft transition-colors hover:bg-gold hover:text-ink"
          >
            <Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            <span>Leave a Review</span>
          </Link>
        </div>

        {/* Quick Navigation */}
        <nav
          aria-label="Footer navigation"
          className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-gold/15 pt-7 text-xs font-semibold tracking-[0.14em] text-cream/75 uppercase"
        >
          {QUICK_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-gold"
            >
              {link.label}
            </a>
          ))}
          <Link href="/review" className="text-gold-soft transition-colors hover:text-gold">
            Patient Review QR
          </Link>
        </nav>

        {/* Copyright */}
        <p className="mt-8 text-xs text-cream/50">
          &copy; 2026 {CLINIC_CONFIG.name}. All rights reserved. Board Bazar,
          Peshawar.
        </p>
      </div>
    </footer>
  );
}
