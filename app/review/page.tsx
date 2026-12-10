import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Clock, MapPin, Star } from "lucide-react";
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

// Direct Google Maps listing for Dentology (Flat no-6B, Arbab Plaza, University Rd, Canal Town / Board, Peshawar)
const GOOGLE_REVIEW_URL = CLINIC_CONFIG.maps.placeUrl;

const WHATSAPP_FEEDBACK_URL = `${CLINIC_CONFIG.whatsappUrl}?text=${encodeURIComponent(
  `Assalam-o-Alaikum ${CLINIC_CONFIG.name}, I recently visited the clinic and would like to share my feedback:`
)}`;

export const metadata: Metadata = {
  title: "Share Your Experience",
  description: `Leave a Google review or share direct feedback with ${CLINIC_CONFIG.name}, Board Bazar, Peshawar.`,
};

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

export default function ReviewPage() {
  return (
    <main className="paper-grain relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-ink px-4 py-12 text-cream sm:px-6">
      {/* Subtle warm ambient gold glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-gold/15 blur-3xl"
      />

      <div className="relative z-10 w-full max-w-md">
        {/* Top White Logo Pill */}
        <div className="flex justify-center">
          <Link
            href="/"
            aria-label={CLINIC_CONFIG.name}
            className="inline-flex -rotate-1 items-center rounded-full border-2 border-ink bg-white px-5 py-2 shadow-hard-gold-sm transition-transform duration-200 hover:rotate-0"
          >
            <Image
              src="/images/dentology-logo.png"
              alt={CLINIC_CONFIG.name}
              width={152}
              height={64}
              loading="eager"
              fetchPriority="high"
              quality={90}
              className="h-9 w-auto object-contain"
            />
          </Link>
        </div>

        {/* Main Cream Card */}
        <section className="mt-7 rounded-3xl border-2 border-ink border-t-[6px] border-t-gold bg-cream p-6 text-center text-ink shadow-hard-lg sm:p-8">
          {/* 5 Gold Stars */}
          <div
            aria-label="5 out of 5 stars"
            className="inline-flex items-center gap-1.5 rounded-full border border-gold/50 bg-white px-4 py-2 shadow-xs"
          >
            {Array.from({ length: 5 }).map((_, idx) => (
              <Star
                key={idx}
                className="h-5 w-5 fill-gold text-gold"
                aria-hidden="true"
              />
            ))}
          </div>

          <p className="mt-5 text-[11px] font-bold tracking-[0.2em] text-ink-2/65 uppercase">
            Thank You For Visiting Us
          </p>

          <h1 className="mt-2 font-heading text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
            How Was Your Visit at{" "}
            <span className="font-editorial font-normal underline decoration-gold decoration-2 underline-offset-4">
              Dentology?
            </span>
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-ink-2/85">
            Your feedback helps patients across Peshawar discover trusted,
            specialist-led dental care at Arbab Plaza, Board Bazar.
          </p>

          {/* Primary Google Review CTA */}
          <div className="mt-7 space-y-3">
            <a
              href={GOOGLE_REVIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-ink bg-gold px-6 py-4 font-heading text-sm font-bold tracking-wide text-ink shadow-hard-sm transition-all duration-200 hover:scale-[1.02] hover:bg-gold-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
            >
              <Star className="h-4 w-4 fill-ink text-ink" aria-hidden="true" />
              <span>LEAVE A GOOGLE REVIEW</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            {/* Direct WhatsApp Feedback CTA */}
            <a
              href={WHATSAPP_FEEDBACK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-ink bg-whatsapp px-6 py-3.5 font-heading text-sm font-bold tracking-wide text-white shadow-hard-sm transition-transform duration-200 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
            >
              <WhatsAppIcon className="h-5 w-5" />
              <span>Message Us on WhatsApp</span>
            </a>
          </div>

          {/* Clinic Quick Info Strip */}
          <div className="mt-7 space-y-2 border-t border-ink/15 pt-5 text-xs text-ink-2/80">
            <p className="flex items-center justify-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
              <span>Arbab Plaza, near Taroon Wedding Hall, Board, Peshawar</span>
            </p>
            <p className="flex items-center justify-center gap-1.5">
              <Clock className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
              <span>{CLINIC_CONFIG.hours}</span>
            </p>
            <p className="pt-1">
              <a
                href={CLINIC_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-bold text-ink underline decoration-gold underline-offset-4 hover:text-ink-2"
              >
                <InstagramIcon className="h-3.5 w-3.5 text-gold" />
                <span>Follow {CLINIC_CONFIG.instagram}</span>
              </a>
            </p>
          </div>
        </section>

        {/* Back to Website */}
        <div className="mt-6 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-gold-soft uppercase transition-colors hover:text-gold"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Dentology Website</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
