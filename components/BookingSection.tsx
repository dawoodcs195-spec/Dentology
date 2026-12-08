"use client";

import {
  useCallback,
  useEffect,
  useState,
  type FormEvent,
} from "react";
import Image from "next/image";
import {
  AlertCircle,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  Loader2,
  MapPin,
  Phone,
  RotateCcw,
  ShieldCheck,
  Stethoscope,
  User,
} from "lucide-react";
import { CLINIC_CONFIG, type TimeSlot } from "@/config/clinic";

const DEFAULT_TREATMENT = "General Check-up";
const DEFAULT_DOCTOR = "Any Available Specialist";

interface ConfirmedBooking {
  bookingId: string;
  name: string;
  phone: string;
  treatment: string;
  doctor: string;
  date: string;
  timeSlot: TimeSlot;
  notes: string;
}

interface BookingApiResponse {
  success: boolean;
  bookingId?: string;
  error?: string;
  fieldErrors?: Record<string, string>;
}

function getLocalTodayIso(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function isSundayDate(isoDate: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return false;
  const parsed = new Date(`${isoDate}T00:00:00`);
  return !Number.isNaN(parsed.getTime()) && parsed.getDay() === 0;
}

function formatReadableDate(isoDate: string): string {
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat("en-PK", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(parsed);
}

function matchTreatmentOption(raw: string | null): string | null {
  if (!raw) return null;
  const query = raw.trim().toLowerCase();
  if (!query) return null;
  if (query === DEFAULT_TREATMENT.toLowerCase()) return DEFAULT_TREATMENT;

  const found = CLINIC_CONFIG.treatments.find(
    (t) =>
      t.name.toLowerCase() === query ||
      t.slug.toLowerCase() === query
  );
  return found ? found.name : null;
}

function matchDoctorOption(raw: string | null): string | null {
  if (!raw) return null;
  const query = raw.trim().toLowerCase();
  if (!query) return null;
  if (query === DEFAULT_DOCTOR.toLowerCase()) return DEFAULT_DOCTOR;

  const found = CLINIC_CONFIG.specialists.find(
    (s) =>
      s.fullName.toLowerCase() === query ||
      s.name.toLowerCase() === query ||
      s.id.toLowerCase() === query
  );
  return found ? found.fullName : null;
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

export default function BookingSection() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [treatment, setTreatment] = useState<string>(DEFAULT_TREATMENT);
  const [doctor, setDoctor] = useState<string>(DEFAULT_DOCTOR);
  const [date, setDate] = useState("");
  const [minDate, setMinDate] = useState("");
  const [timeSlot, setTimeSlot] = useState<TimeSlot>(CLINIC_CONFIG.timeSlots[0]);
  const [notes, setNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [confirmed, setConfirmed] = useState<ConfirmedBooking | null>(null);
  const [copied, setCopied] = useState(false);

  const syncFromLocationAndStorage = useCallback(() => {
    const params = new URLSearchParams(window.location.search);

    let storedTreatment: string | null = null;
    let storedDoctor: string | null = null;
    try {
      storedTreatment = window.sessionStorage.getItem(
        "dentology:selected-treatment"
      );
      storedDoctor = window.sessionStorage.getItem("dentology:selected-doctor");
    } catch {
      // Ignore private browsing restrictions
    }

    const matchedTreatment = matchTreatmentOption(
      params.get("treatment") ?? storedTreatment
    );
    if (matchedTreatment) {
      setTreatment(matchedTreatment);
    }

    const matchedDoctor = matchDoctorOption(
      params.get("doctor") ?? storedDoctor
    );
    if (matchedDoctor) {
      setDoctor(matchedDoctor);
    }
  }, []);

  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => {
      setMinDate(getLocalTodayIso());
      syncFromLocationAndStorage();
    });

    const handleSelectTreatment = (event: Event) => {
      const detail = (event as CustomEvent<{ name?: string; slug?: string }>)
        .detail;
      const matched = matchTreatmentOption(detail?.name ?? detail?.slug ?? null);
      if (matched) {
        setTreatment(matched);
        setConfirmed(null);
      }
    };

    const handleSelectDoctor = (event: Event) => {
      const detail = (
        event as CustomEvent<{ fullName?: string; name?: string; id?: string }>
      ).detail;
      const matched = matchDoctorOption(
        detail?.fullName ?? detail?.name ?? detail?.id ?? null
      );
      if (matched) {
        setDoctor(matched);
        setConfirmed(null);
      }
    };

    window.addEventListener("dentology:select-treatment", handleSelectTreatment);
    window.addEventListener("dentology:select-doctor", handleSelectDoctor);
    window.addEventListener("popstate", syncFromLocationAndStorage);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener(
        "dentology:select-treatment",
        handleSelectTreatment
      );
      window.removeEventListener("dentology:select-doctor", handleSelectDoctor);
      window.removeEventListener("popstate", syncFromLocationAndStorage);
    };
  }, [syncFromLocationAndStorage]);

  const sundaySelected = isSundayDate(date);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);
    setFieldErrors({});

    if (sundaySelected) {
      setFieldErrors({
        date: "Dentology is closed on Sundays. Please choose a Monday–Saturday date.",
      });
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch("/api/book", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          treatment,
          doctor,
          date,
          timeSlot,
          notes: notes.trim(),
        }),
      });

      const data = (await response.json()) as BookingApiResponse;

      if (!response.ok || !data.success || !data.bookingId) {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setErrorMessage(
          data.error ??
            `We could not submit your request. Please WhatsApp us at ${CLINIC_CONFIG.phone}.`
        );
        return;
      }

      setConfirmed({
        bookingId: data.bookingId,
        name: name.trim(),
        phone: phone.trim(),
        treatment,
        doctor,
        date,
        timeSlot,
        notes: notes.trim(),
      });
    } catch {
      setErrorMessage(
        `Network error while confirming your booking. Please try again or WhatsApp ${CLINIC_CONFIG.phone}.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setConfirmed(null);
    setName("");
    setPhone("");
    setDate("");
    setTimeSlot(CLINIC_CONFIG.timeSlots[0]);
    setNotes("");
    setErrorMessage(null);
    setFieldErrors({});
    setCopied(false);
  };

  const handleCopyId = async (bookingId: string) => {
    try {
      await navigator.clipboard.writeText(bookingId);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const buildWhatsAppPassUrl = (booking: ConfirmedBooking): string => {
    const lines = [
      `Assalam-o-Alaikum ${CLINIC_CONFIG.name},`,
      "Here is my Digital Appointment Pass:",
      `• Booking ID: ${booking.bookingId}`,
      `• Patient: ${booking.name}`,
      `• Phone: ${booking.phone}`,
      `• Treatment: ${booking.treatment}`,
      `• Specialist: ${booking.doctor}`,
      `• Date: ${formatReadableDate(booking.date)} (${booking.date})`,
      `• Evening Slot: ${booking.timeSlot}`,
    ];
    if (booking.notes) {
      lines.push(`• Notes: ${booking.notes}`);
    }
    return `${CLINIC_CONFIG.whatsappUrl}?text=${encodeURIComponent(lines.join("\n"))}`;
  };

  return (
    <section
      id="book"
      aria-labelledby="booking-heading"
      className="paper-grain relative scroll-mt-24 overflow-hidden border-t border-gold/25 bg-ink-2 py-20 text-cream sm:py-24 lg:py-28"
    >
      {/* Subtle golden glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/4 h-72 w-72 rounded-full bg-gold/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.22em] text-gold uppercase">
            <span aria-hidden="true" className="h-px w-6 bg-gold" />
            <span>RESERVE YOUR EVENING CONSULTATION</span>
          </p>
          <h2
            id="booking-heading"
            className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-cream sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]"
          >
            Book Your Visit in{" "}
            <span className="font-editorial font-normal text-gold-soft">
              Board Bazar
            </span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-cream/80 sm:text-base">
            Select your treatment, preferred Assistant Professor, and evening
            slot to generate an instant{" "}
            <span className="numeric-tabular font-semibold text-gold-soft">
              DEN-XXXX
            </span>{" "}
            appointment pass.
          </p>
        </div>

        {/* 2-Column Desktop Split */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-[0.92fr_1.15fr] lg:items-start lg:gap-10">
          {/* Left Column: Clinic Interior Preview + Clinic Info + Board Bazar Google Map */}
          <div className="space-y-6">
            {/* Sleek Rounded Clinic Interior Preview Card (clinic 2.webp) */}
            <div className="group relative overflow-hidden rounded-3xl border-2 border-ink bg-ink shadow-hard-gold-sm">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={CLINIC_CONFIG.images.clinicSecondary}
                  alt={`${CLINIC_CONFIG.name} sterile dental treatment bay at Arbab Plaza, Board Bazar`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent"
                />
                <div className="absolute right-4 bottom-4 left-4 flex items-end justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-bold tracking-[0.2em] text-gold uppercase">
                      Inside Dentology • Suite 02
                    </p>
                    <p className="mt-0.5 font-heading text-sm font-bold text-cream sm:text-base">
                      Sterile Chairside Care in Board Bazar
                    </p>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-gold/50 bg-ink/85 px-3 py-1 text-[10px] font-bold tracking-wider text-gold-soft uppercase backdrop-blur-sm">
                    <ShieldCheck className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                    Class-B
                  </span>
                </div>
              </div>
            </div>

            <div className="paper-grain rounded-3xl border-2 border-ink bg-cream p-6 text-ink shadow-hard-gold-sm sm:p-7">
            <div className="flex items-center justify-between gap-3 border-b border-ink/15 pb-4">
              <div>
                <p className="text-[11px] font-bold tracking-[0.2em] text-ink-2/65 uppercase">
                  Clinic Location &amp; Hours
                </p>
                <h3 className="mt-1 font-heading text-2xl font-extrabold tracking-tight text-ink">
                  Arbab Plaza, Board Bazar
                </h3>
              </div>
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border-2 border-ink bg-gold text-ink shadow-hard-sm">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
            </div>

            <div className="mt-5 space-y-4 text-sm text-ink-2">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink text-gold">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-bold tracking-wider text-ink uppercase">
                    Address
                  </p>
                  <p className="mt-0.5 leading-relaxed font-medium text-ink-2">
                    {CLINIC_CONFIG.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink text-gold">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-bold tracking-wider text-ink uppercase">
                    Evening Clinic Hours
                  </p>
                  <p className="mt-0.5 font-medium text-ink-2">
                    Mon–Sat: 5:00 PM – 8:30 PM
                  </p>
                  <p className="text-xs font-semibold text-ink-2/65">
                    Sunday Closed
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-whatsapp text-white">
                  <WhatsAppIcon className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-bold tracking-wider text-ink uppercase">
                    Direct WhatsApp &amp; Reception
                  </p>
                  <div className="mt-1 flex flex-wrap items-center gap-3">
                    <a
                      href={CLINIC_CONFIG.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="numeric-tabular inline-flex items-center gap-1.5 rounded-full border border-ink bg-whatsapp px-3.5 py-1 text-xs font-bold text-white transition-transform hover:scale-105"
                    >
                      <WhatsAppIcon className="h-3.5 w-3.5" />
                      <span>{CLINIC_CONFIG.phone}</span>
                    </a>
                    <a
                      href={`tel:${CLINIC_CONFIG.phoneInternational}`}
                      className="numeric-tabular inline-flex items-center gap-1 text-xs font-bold text-ink underline decoration-gold underline-offset-4 hover:text-ink-2"
                    >
                      <Phone className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                      <span>Call Clinic</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Embedded Google Map pinned directly to Dentology (Arbab Plaza, University Rd, Canal Town / Board) */}
            <div className="mt-6 overflow-hidden rounded-2xl border-2 border-ink bg-white shadow-hard-sm">
              <iframe
                title="Dentology Dental Clinic Location — Flat no-6B, Arbab Plaza, University Rd, Canal Town / Board, Peshawar"
                src={CLINIC_CONFIG.maps.embedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-64 w-full border-0 sm:h-72"
                allowFullScreen
              />
            </div>

            <div className="mt-3.5 flex items-center justify-between text-xs">
              <span className="font-medium text-ink-2/75">
                Right near Taroon Wedding Hall ({CLINIC_CONFIG.maps.plusCode})
              </span>
              <a
                href={CLINIC_CONFIG.maps.placeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-bold text-ink underline decoration-gold underline-offset-4 hover:text-ink-2"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
            </div>
          </div>

          {/* Right Column: Live Booking Form OR Digital Appointment Pass */}
          <div className="paper-grain rounded-3xl border-2 border-ink border-t-[6px] border-t-gold bg-cream p-6 text-ink shadow-hard-lg sm:p-8">
            {confirmed ? (
              /* Digital Appointment Pass */
              <div className="space-y-6">
                <div className="rounded-2xl border-2 border-ink bg-ink p-5 text-cream sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-gold/20 px-3 py-1 text-[11px] font-bold tracking-[0.16em] text-gold uppercase">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Digital Appointment Pass</span>
                    </span>
                    <span className="text-xs font-medium text-sand/85">
                      {CLINIC_CONFIG.shortName} • Board Bazar
                    </span>
                  </div>

                  <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
                    <div>
                      <p className="text-[11px] font-semibold tracking-[0.2em] text-cream/65 uppercase">
                        Confirmation Code
                      </p>
                      <p className="numeric-tabular mt-1 font-heading text-3xl font-extrabold tracking-wider text-gold sm:text-4xl">
                        {confirmed.bookingId}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopyId(confirmed.bookingId)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-ink-2 px-3.5 py-2 text-xs font-semibold text-cream transition-colors hover:border-gold hover:text-gold"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                          <span>Copy ID</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Perforated Ticket Details */}
                <div className="rounded-2xl border-2 border-dashed border-ink/35 bg-white p-5 sm:p-6">
                  <dl className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-[11px] font-bold tracking-[0.16em] text-ink-2/60 uppercase">
                        Patient Name
                      </dt>
                      <dd className="mt-1 font-heading text-base font-bold text-ink">
                        {confirmed.name}
                      </dd>
                    </div>

                    <div>
                      <dt className="text-[11px] font-bold tracking-[0.16em] text-ink-2/60 uppercase">
                        Phone / WhatsApp
                      </dt>
                      <dd className="numeric-tabular mt-1 font-semibold text-ink">
                        {confirmed.phone}
                      </dd>
                    </div>

                    <div>
                      <dt className="text-[11px] font-bold tracking-[0.16em] text-ink-2/60 uppercase">
                        Treatment
                      </dt>
                      <dd className="mt-1 font-semibold text-ink">
                        {confirmed.treatment}
                      </dd>
                    </div>

                    <div>
                      <dt className="text-[11px] font-bold tracking-[0.16em] text-ink-2/60 uppercase">
                        Preferred Specialist
                      </dt>
                      <dd className="mt-1 font-semibold text-ink">
                        {confirmed.doctor}
                      </dd>
                    </div>

                    <div>
                      <dt className="text-[11px] font-bold tracking-[0.16em] text-ink-2/60 uppercase">
                        Appointment Date
                      </dt>
                      <dd className="numeric-tabular mt-1 font-bold text-ink">
                        {formatReadableDate(confirmed.date)}
                      </dd>
                    </div>

                    <div>
                      <dt className="text-[11px] font-bold tracking-[0.16em] text-ink-2/60 uppercase">
                        Evening Time Slot
                      </dt>
                      <dd className="numeric-tabular mt-1 inline-flex items-center rounded-full bg-gold/30 px-3 py-0.5 font-bold text-ink">
                        {confirmed.timeSlot}
                      </dd>
                    </div>
                  </dl>

                  {confirmed.notes && (
                    <div className="mt-4 border-t border-ink/15 pt-3.5 text-sm">
                      <p className="text-[11px] font-bold tracking-[0.16em] text-ink-2/60 uppercase">
                        Patient Notes
                      </p>
                      <p className="mt-1 text-ink-2">{confirmed.notes}</p>
                    </div>
                  )}
                </div>

                {/* One-Click WhatsApp Pass + Reset */}
                <div className="flex flex-col gap-3 sm:flex-row">
                  <a
                    href={buildWhatsAppPassUrl(confirmed)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border-2 border-ink bg-whatsapp px-6 py-3.5 font-heading text-sm font-bold tracking-wide text-white shadow-hard-sm transition-transform duration-200 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
                  >
                    <WhatsAppIcon className="h-5 w-5" />
                    <span>Send Pass on WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-ink bg-white px-5 py-3.5 font-heading text-xs font-bold tracking-wider text-ink uppercase transition-colors hover:bg-sand/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    <span>Book Another Appointment</span>
                  </button>
                </div>
              </div>
            ) : (
              /* Live Booking Form */
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/15 pb-4">
                  <div>
                    <p className="text-[11px] font-bold tracking-[0.2em] text-ink-2/65 uppercase">
                      Online Appointment Request
                    </p>
                    <h3 className="mt-1 font-heading text-2xl font-extrabold tracking-tight text-ink">
                      Request Your Evening Slot
                    </h3>
                  </div>
                  <span className="rounded-full border border-ink/20 bg-gold-soft px-3 py-1 text-[11px] font-bold tracking-wider text-ink uppercase">
                    Instant Pass
                  </span>
                </div>

                {errorMessage && (
                  <div
                    role="alert"
                    className="flex items-start gap-3 rounded-2xl border-2 border-red-700/40 bg-red-50 p-4 text-sm text-red-900"
                  >
                    <AlertCircle
                      className="mt-0.5 h-5 w-5 shrink-0 text-red-700"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold">{errorMessage}</p>
                      <a
                        href={CLINIC_CONFIG.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-flex items-center gap-1 text-xs font-bold text-red-800 underline underline-offset-4"
                      >
                        <span>Message reception on WhatsApp ({CLINIC_CONFIG.phone})</span>
                      </a>
                    </div>
                  </div>
                )}

                {/* Row 1: Full Name + Phone */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="mb-1.5 flex items-center gap-1.5 text-xs font-bold tracking-wider text-ink uppercase"
                    >
                      <User className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                      <span>Patient Full Name *</span>
                    </label>
                    <input
                      id="booking-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Ahmad Khan"
                      className="w-full rounded-xl border-2 border-ink/25 bg-white px-4 py-3 text-sm font-medium text-ink placeholder:text-ink-2/40 focus:border-ink focus:outline-none focus:ring-2 focus:ring-gold/50"
                    />
                    {fieldErrors.name && (
                      <p className="mt-1 text-xs font-semibold text-red-700">
                        {fieldErrors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="mb-1.5 flex items-center gap-1.5 text-xs font-bold tracking-wider text-ink uppercase"
                    >
                      <Phone className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                      <span>Phone / WhatsApp *</span>
                    </label>
                    <input
                      id="booking-phone"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      required
                      autoComplete="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="03XX-XXXXXXX"
                      className="numeric-tabular w-full rounded-xl border-2 border-ink/25 bg-white px-4 py-3 text-sm font-medium text-ink placeholder:text-ink-2/40 focus:border-ink focus:outline-none focus:ring-2 focus:ring-gold/50"
                    />
                    {fieldErrors.phone && (
                      <p className="mt-1 text-xs font-semibold text-red-700">
                        {fieldErrors.phone}
                      </p>
                    )}
                  </div>
                </div>

                {/* Row 2: Treatment + Preferred Doctor */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-treatment"
                      className="mb-1.5 flex items-center gap-1.5 text-xs font-bold tracking-wider text-ink uppercase"
                    >
                      <Stethoscope
                        className="h-3.5 w-3.5 text-gold"
                        aria-hidden="true"
                      />
                      <span>Treatment *</span>
                    </label>
                    <select
                      id="booking-treatment"
                      name="treatment"
                      required
                      value={treatment}
                      onChange={(e) => setTreatment(e.target.value)}
                      className="w-full rounded-xl border-2 border-ink/25 bg-white px-3.5 py-3 text-sm font-medium text-ink focus:border-ink focus:outline-none focus:ring-2 focus:ring-gold/50"
                    >
                      <option value={DEFAULT_TREATMENT}>
                        {DEFAULT_TREATMENT}
                      </option>
                      {CLINIC_CONFIG.treatments.map((item) => (
                        <option key={item.slug} value={item.name}>
                          {item.name} ({item.startingPrice})
                        </option>
                      ))}
                    </select>
                    {fieldErrors.treatment && (
                      <p className="mt-1 text-xs font-semibold text-red-700">
                        {fieldErrors.treatment}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-doctor"
                      className="mb-1.5 flex items-center gap-1.5 text-xs font-bold tracking-wider text-ink uppercase"
                    >
                      <User className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                      <span>Preferred Doctor</span>
                    </label>
                    <select
                      id="booking-doctor"
                      name="doctor"
                      value={doctor}
                      onChange={(e) => setDoctor(e.target.value)}
                      className="w-full rounded-xl border-2 border-ink/25 bg-white px-3.5 py-3 text-sm font-medium text-ink focus:border-ink focus:outline-none focus:ring-2 focus:ring-gold/50"
                    >
                      <option value={DEFAULT_DOCTOR}>{DEFAULT_DOCTOR}</option>
                      {CLINIC_CONFIG.specialists.map((spec) => (
                        <option key={spec.id} value={spec.fullName}>
                          {spec.fullName}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Row 3: Preferred Date */}
                <div>
                  <label
                    htmlFor="booking-date"
                    className="mb-1.5 flex items-center gap-1.5 text-xs font-bold tracking-wider text-ink uppercase"
                  >
                    <Calendar
                      className="h-3.5 w-3.5 text-gold"
                      aria-hidden="true"
                    />
                    <span>Preferred Date (Mon–Sat) *</span>
                  </label>
                  <input
                    id="booking-date"
                    name="date"
                    type="date"
                    required
                    min={minDate}
                    value={date}
                    onChange={(e) => {
                      setDate(e.target.value);
                      if (fieldErrors.date) {
                        setFieldErrors((prev) => {
                          const next = { ...prev };
                          delete next.date;
                          return next;
                        });
                      }
                    }}
                    className="numeric-tabular w-full rounded-xl border-2 border-ink/25 bg-white px-4 py-3 text-sm font-medium text-ink focus:border-ink focus:outline-none focus:ring-2 focus:ring-gold/50"
                  />
                  {sundaySelected && (
                    <p className="mt-1.5 text-xs font-semibold text-amber-800">
                      Dentology is closed on Sundays. Please pick any day Monday
                      through Saturday.
                    </p>
                  )}
                  {fieldErrors.date && !sundaySelected && (
                    <p className="mt-1 text-xs font-semibold text-red-700">
                      {fieldErrors.date}
                    </p>
                  )}
                </div>

                {/* Row 4: Evening Time Slot Pill Selector */}
                <div>
                  <span
                    id="booking-timeslot-label"
                    className="mb-2 flex items-center gap-1.5 text-xs font-bold tracking-wider text-ink uppercase"
                  >
                    <Clock className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                    <span>Evening Time Slot *</span>
                  </span>
                  <div
                    role="radiogroup"
                    aria-labelledby="booking-timeslot-label"
                    className="grid grid-cols-3 gap-2 sm:grid-cols-4"
                  >
                    {CLINIC_CONFIG.timeSlots.map((slot) => {
                      const active = timeSlot === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => setTimeSlot(slot)}
                          className={`numeric-tabular rounded-xl border-2 px-3 py-2.5 text-xs font-bold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:text-sm ${
                            active
                              ? "border-ink bg-ink text-gold shadow-hard-gold-sm"
                              : "border-ink/20 bg-white text-ink hover:border-ink hover:bg-sand/35"
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                  {fieldErrors.timeSlot && (
                    <p className="mt-1 text-xs font-semibold text-red-700">
                      {fieldErrors.timeSlot}
                    </p>
                  )}
                </div>

                {/* Row 5: Optional Notes */}
                <div>
                  <label
                    htmlFor="booking-notes"
                    className="mb-1.5 block text-xs font-bold tracking-wider text-ink uppercase"
                  >
                    Notes or Symptoms{" "}
                    <span className="font-normal text-ink-2/60 normal-case">
                      (Optional)
                    </span>
                  </label>
                  <textarea
                    id="booking-notes"
                    name="notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share any tooth sensitivity, pain, or questions for your specialist..."
                    className="w-full resize-none rounded-xl border-2 border-ink/25 bg-white px-4 py-3 text-sm text-ink placeholder:text-ink-2/40 focus:border-ink focus:outline-none focus:ring-2 focus:ring-gold/50"
                  />
                </div>

                {/* Submit CTA */}
                <button
                  type="submit"
                  disabled={submitting || sundaySelected}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-ink bg-ink px-6 py-4 font-heading text-xs font-bold tracking-[0.14em] text-cream uppercase shadow-hard-gold-sm transition-all duration-200 hover:bg-gold hover:text-ink disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:text-sm"
                >
                  {submitting ? (
                    <>
                      <Loader2
                        className="h-4 w-4 animate-spin"
                        aria-hidden="true"
                      />
                      <span>CONFIRMING APPOINTMENT REQUEST...</span>
                    </>
                  ) : (
                    <>
                      <span>CONFIRM APPOINTMENT REQUEST</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
