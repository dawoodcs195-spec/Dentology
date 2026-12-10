"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type MouseEvent,
} from "react";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  Copy,
  Sparkles,
  X,
} from "lucide-react";
import type { BookingModalOptions } from "@/components/BookingModalContext";
import ShimmerImage from "@/components/ShimmerImage";
import { CLINIC_CONFIG, type TimeSlot } from "@/config/clinic";

type ModalStep = 1 | 2 | 3 | 4;

const ANY_DOCTOR_ID = "any-available";
const ANY_DOCTOR_NAME = "Any Available Assistant Professor";
const CUSTOM_INQUIRY_TITLE = "Other / General Check-up & Pain Relief";

const DOCTOR_FOCUS_SLUGS: Record<string, readonly string[]> = {
  "dr-sajid-hussain": [
    "dental-implants",
    "root-canal-treatment",
    "composite-filling",
    "gic-filling",
    "pfm-crown",
    "zirconium-crown",
  ],
  "dr-ali-hamad": [
    "zirconium-crown",
    "pfm-crown",
    "composite-filling",
    "gic-filling",
    "dentures",
    "veneers",
  ],
  "dr-usama-aurangzeb": [
    "veneers",
    "teeth-bleaching",
    "scaling-and-polishing",
    "impacted-extraction",
    "simple-extraction",
    "composite-filling",
  ],
};

const STEP_LABELS: readonly { step: ModalStep; label: string }[] = [
  { step: 1, label: "Dentist" },
  { step: 2, label: "Treatment" },
  { step: 3, label: "Date & Time" },
  { step: 4, label: "Your Info" },
];

interface ScheduleDateOption {
  iso: string;
  weekday: string;
  month: string;
  day: string;
  display: string;
}

interface ConfirmedPass {
  passId: string;
  patientName: string;
  phone: string;
  dentist: string;
  treatment: string;
  dateDisplay: string;
  timeSlot: TimeSlot;
  notes: string;
  whatsappUrl: string;
}

function buildNextClinicDates(count = 14): ScheduleDateOption[] {
  const results: ScheduleDateOption[] = [];
  const cursor = new Date();
  cursor.setHours(12, 0, 0, 0);

  const weekdayFmt = new Intl.DateTimeFormat("en-US", { weekday: "short" });
  const monthFmt = new Intl.DateTimeFormat("en-US", { month: "short" });

  let guard = 0;
  while (results.length < count && guard < 40) {
    guard += 1;
    // Skip Sundays (0) — Dentology operates Monday–Saturday
    if (cursor.getDay() !== 0) {
      const year = cursor.getFullYear();
      const monthNum = String(cursor.getMonth() + 1).padStart(2, "0");
      const dayNum = String(cursor.getDate()).padStart(2, "0");
      const weekday = weekdayFmt.format(cursor);
      const month = monthFmt.format(cursor);
      const day = String(cursor.getDate());

      results.push({
        iso: `${year}-${monthNum}-${dayNum}`,
        weekday,
        month,
        day,
        display: `${weekday}, ${month} ${day}`,
      });
    }
    cursor.setDate(cursor.getDate() + 1);
  }

  return results;
}

function generatePassCode(): string {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  if (typeof window !== "undefined" && window.crypto?.getRandomValues) {
    const bytes = new Uint8Array(4);
    window.crypto.getRandomValues(bytes);
    for (let i = 0; i < 4; i++) {
      code += alphabet[bytes[i] % alphabet.length];
    }
  } else {
    for (let i = 0; i < 4; i++) {
      code += alphabet[Math.floor(Math.random() * alphabet.length)];
    }
  }
  return `DEN-${code}`;
}

interface BookingModalProps {
  initialOptions: BookingModalOptions;
  onClose: () => void;
}

export default function BookingModal({
  initialOptions,
  onClose,
}: BookingModalProps) {
  const matchedInitialDoctor = initialOptions.doctorId
    ? CLINIC_CONFIG.specialists.find((s) => s.id === initialOptions.doctorId)
    : undefined;
  const initialServiceTitle = initialOptions.serviceTitle?.trim() || null;

  // Smart shortcut routing:
  // - Specialist CTA (doctorId) -> Page 2 (Treatment)
  // - Treatment CTA (serviceTitle) -> Page 1 (Dentist), auto-skipping to Page 3 on pick
  // - General CTA -> Page 1 (Dentist)
  const [step, setStep] = useState<ModalStep>(
    matchedInitialDoctor && !initialServiceTitle
      ? 2
      : matchedInitialDoctor && initialServiceTitle
        ? 3
        : 1
  );
  const [selectedDoctorId, setSelectedDoctorId] = useState<string | null>(
    matchedInitialDoctor ? matchedInitialDoctor.id : null
  );
  const [selectedTreatment, setSelectedTreatment] = useState<string | null>(
    initialServiceTitle
  );
  const [hasTreatmentShortcut, setHasTreatmentShortcut] = useState<boolean>(
    Boolean(initialServiceTitle && !matchedInitialDoctor)
  );
  const [selectedDateIso, setSelectedDateIso] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<TimeSlot | null>(null);

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmedPass, setConfirmedPass] = useState<ConfirmedPass | null>(
    null
  );
  const [copiedPass, setCopiedPass] = useState(false);

  const bodyScrollRef = useRef<HTMLDivElement | null>(null);
  const clinicDates = useMemo(() => buildNextClinicDates(14), []);

  // Lock body scroll and close on Escape while modal is mounted
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  // Reset modal inner scroll cleanly on step change
  useEffect(() => {
    bodyScrollRef.current?.scrollTo({ top: 0, behavior: "auto" });
  }, [step, confirmedPass]);

  const selectedDoctorObj = useMemo(() => {
    if (!selectedDoctorId || selectedDoctorId === ANY_DOCTOR_ID) return null;
    return (
      CLINIC_CONFIG.specialists.find((s) => s.id === selectedDoctorId) ?? null
    );
  }, [selectedDoctorId]);

  const selectedDoctorDisplay = selectedDoctorObj
    ? selectedDoctorObj.name
    : ANY_DOCTOR_NAME;

  const selectedDateObj = useMemo(
    () => clinicDates.find((d) => d.iso === selectedDateIso) ?? null,
    [clinicDates, selectedDateIso]
  );

  const focusSlugs = selectedDoctorObj
    ? DOCTOR_FOCUS_SLUGS[selectedDoctorObj.id] ?? []
    : [];

  const handleBackdropClick = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  const handleSelectDoctor = (doctorId: string) => {
    setSelectedDoctorId(doctorId);
    if (hasTreatmentShortcut && selectedTreatment) {
      setHasTreatmentShortcut(false);
      setStep(3);
    } else {
      setStep(2);
    }
  };

  const handleSelectTreatment = (title: string) => {
    setSelectedTreatment(title);
    setHasTreatmentShortcut(false);
    setStep(3);
  };

  const canJumpToStep = (target: ModalStep): boolean => {
    if (confirmedPass) return false;
    if (target === 1) return true;
    if (target === 2) return Boolean(selectedDoctorId || selectedTreatment);
    if (target === 3) return Boolean(selectedDoctorId && selectedTreatment);
    if (target === 4) {
      return Boolean(
        selectedDoctorId && selectedTreatment && selectedDateIso && selectedTime
      );
    }
    return false;
  };

  const isStepCompleted = (target: ModalStep): boolean => {
    if (confirmedPass) return true;
    if (target === 1) return Boolean(selectedDoctorId);
    if (target === 2) return Boolean(selectedTreatment);
    if (target === 3) return Boolean(selectedDateIso && selectedTime);
    return false;
  };

  const handleConfirmBooking = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = fullName.trim();
    const trimmedPhone = phone.trim();
    const trimmedNotes = notes.trim();

    if (trimmedName.length < 2) {
      setFormError("Please enter your full name.");
      return;
    }

    const phoneDigits = trimmedPhone.replace(/\D/g, "");
    if (phoneDigits.length < 7) {
      setFormError("Please enter a valid phone or WhatsApp number.");
      return;
    }

    if (!selectedDateObj || !selectedTime || !selectedTreatment) {
      setFormError("Please select your treatment, date, and evening slot.");
      return;
    }

    setFormError(null);

    const passId = generatePassCode();
    const dentistLabel = selectedDoctorObj
      ? selectedDoctorObj.fullName
      : ANY_DOCTOR_NAME;

    const lines = [
      `Assalam-o-Alaikum ${CLINIC_CONFIG.name},`,
      "Here is my Consultation Booking Pass:",
      `• Pass ID: ${passId}`,
      `• Patient Name: ${trimmedName}`,
      `• Phone: ${trimmedPhone}`,
      `• Dentist: ${dentistLabel}`,
      `• Treatment: ${selectedTreatment}`,
      `• Date & Time: ${selectedDateObj.display} at ${selectedTime}`,
    ];

    if (trimmedNotes) {
      lines.push(`• Notes: ${trimmedNotes}`);
    }

    const whatsappNumber = CLINIC_CONFIG.phoneInternational.replace(/\D/g, "");
    const whatsappHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;

    window.open(whatsappHref, "_blank", "noopener,noreferrer");

    setConfirmedPass({
      passId,
      patientName: trimmedName,
      phone: trimmedPhone,
      dentist: dentistLabel,
      treatment: selectedTreatment,
      dateDisplay: selectedDateObj.display,
      timeSlot: selectedTime,
      notes: trimmedNotes,
      whatsappUrl: whatsappHref,
    });
  };

  const handleCopyPass = async (passId: string) => {
    try {
      await navigator.clipboard.writeText(passId);
      setCopiedPass(true);
      window.setTimeout(() => setCopiedPass(false), 2000);
    } catch {
      // Ignore clipboard restrictions
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      data-lenis-prevent
      onClick={handleBackdropClick}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 backdrop-blur-sm sm:p-5"
    >
      <div className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border-2 border-ink bg-cream text-ink shadow-2xl">
        {/* Obsidian Grainy Modal Header */}
        <header className="paper-grain flex shrink-0 items-center justify-between gap-3 bg-ink px-4 py-3 sm:gap-4 sm:px-7 sm:py-5">
          <div>
            <p className="text-[9px] font-bold tracking-[0.2em] text-gold uppercase sm:text-xs">
              DENTOLOGY SPECIALIST CARE
            </p>
            <h2
              id="booking-modal-title"
              className="mt-0.5 font-serif text-lg font-bold text-cream sm:text-2xl"
            >
              Book Your Consultation
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking modal"
            className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-cream/10 text-cream transition hover:bg-cream/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:h-9 sm:w-9"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </header>

        {/* 4-Page Progress Stepper Bar */}
        <nav
          aria-label="Booking steps"
          className="flex shrink-0 items-center justify-between gap-1 overflow-x-auto border-b border-ink/10 bg-[#F4EFE4] px-3 py-2 text-[11px] no-scrollbar sm:justify-start sm:gap-3 sm:px-7 sm:py-3 sm:text-xs"
        >
          {STEP_LABELS.map((item, idx) => {
            const isActive = !confirmedPass && step === item.step;
            const isCompleted = isStepCompleted(item.step) && !isActive;
            const clickable = canJumpToStep(item.step) && !isActive;

            return (
              <div
                key={item.step}
                className="flex shrink-0 items-center gap-1 sm:gap-3"
              >
                <button
                  type="button"
                  disabled={!clickable}
                  onClick={() => clickable && setStep(item.step)}
                  className={`inline-flex items-center gap-1 rounded-full py-0.5 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:gap-2 ${
                    clickable ? "cursor-pointer hover:opacity-80" : "cursor-default"
                  }`}
                >
                  <span
                    className={`numeric-tabular flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold transition sm:h-6 sm:w-6 sm:text-[11px] ${
                      isActive
                        ? "border border-ink bg-gold text-ink"
                        : isCompleted
                          ? "bg-ink text-cream"
                          : "bg-ink/10 text-ink/45"
                    }`}
                  >
                    {isCompleted ? (
                      <Check className="h-3 w-3 stroke-[2.5] sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                    ) : (
                      item.step
                    )}
                  </span>
                  <span
                    className={`whitespace-nowrap text-[10px] tracking-tight sm:text-xs sm:tracking-normal ${
                      isActive
                        ? "font-bold text-ink"
                        : isCompleted
                          ? "font-semibold text-ink/80"
                          : "font-medium text-ink/45"
                    }`}
                  >
                    {item.label}
                  </span>
                </button>

                {idx < STEP_LABELS.length - 1 ? (
                  <ChevronRight
                    className="h-3 w-3 shrink-0 text-ink/30 sm:h-3.5 sm:w-3.5"
                    aria-hidden="true"
                  />
                ) : null}
              </div>
            );
          })}
        </nav>

        {/* Scrollable Step Body */}
        <div
          ref={bodyScrollRef}
          data-lenis-prevent
          className="flex-1 overflow-y-auto px-3.5 py-3.5 sm:px-7 sm:py-6"
        >
          {confirmedPass ? (
            /* Booking request ready (DEN-XXXX) view */
            <div className="mx-auto max-w-xl py-2 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border-2 border-ink bg-gold text-ink shadow-hard-sm">
                <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
              </div>

              <p className="mt-4 text-[11px] font-bold tracking-[0.2em] text-ink/60 uppercase">
                Your booking request is ready
              </p>

              <div className="mt-2 inline-flex items-center gap-2.5 rounded-2xl border-2 border-ink bg-ink px-5 py-2.5 text-cream shadow-hard-gold-sm">
                <span className="numeric-tabular font-heading text-2xl font-extrabold tracking-widest text-gold sm:text-3xl">
                  {confirmedPass.passId}
                </span>
                <button
                  type="button"
                  onClick={() => handleCopyPass(confirmedPass.passId)}
                  aria-label="Copy pass code"
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-gold/40 bg-ink-2 px-2.5 py-1 text-[10px] font-semibold text-cream transition hover:border-gold hover:text-gold"
                >
                  {copiedPass ? (
                    <>
                      <Check className="h-3 w-3 text-gold" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3 text-gold" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-ink/75 sm:text-sm">
                Send your request on WhatsApp. Your appointment is confirmed
                only after Dentology replies to confirm it.
              </p>

              <div className="mt-5 space-y-2 rounded-xl border border-ink/15 bg-[#F4EFE4] p-4 text-left text-xs sm:text-sm">
                <div className="flex justify-between gap-4">
                  <span className="font-semibold text-ink/60">Patient</span>
                  <span className="font-bold text-ink text-right">
                    {confirmedPass.patientName} ({confirmedPass.phone})
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="font-semibold text-ink/60">Dentist</span>
                  <span className="font-bold text-ink text-right">
                    {confirmedPass.dentist}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="font-semibold text-ink/60">Treatment</span>
                  <span className="font-bold text-ink text-right">
                    {confirmedPass.treatment}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="font-semibold text-ink/60">
                    Date &amp; Time
                  </span>
                  <span className="numeric-tabular font-bold text-ink text-right">
                    {confirmedPass.dateDisplay} at {confirmedPass.timeSlot}
                  </span>
                </div>
                {confirmedPass.notes ? (
                  <div className="flex justify-between gap-4 border-t border-ink/10 pt-2">
                    <span className="font-semibold text-ink/60">Notes</span>
                    <span className="font-medium text-ink/85 text-right">
                      {confirmedPass.notes}
                    </span>
                  </div>
                ) : null}
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
                <a
                  href={confirmedPass.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-ink bg-gold px-6 py-3.5 text-xs font-bold tracking-wider text-ink uppercase shadow-hard-sm transition hover:-translate-y-0.5 hover:bg-gold-bright"
                >
                  <span>Send request on WhatsApp</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex cursor-pointer items-center justify-center rounded-full bg-ink px-7 py-3.5 text-xs font-bold tracking-wider text-cream uppercase transition hover:opacity-90"
                >
                  Done
                </button>
              </div>
            </div>
          ) : step === 1 ? (
            /* PAGE 1 — Dentist Selection */
            <div>
              <div className="text-center">
                {selectedTreatment ? (
                  <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-[#F4EFE4] px-2.5 py-0.5 text-[10px] font-bold text-ink sm:mb-3 sm:px-3 sm:py-1 sm:text-[11px]">
                    <Sparkles className="h-3 w-3 text-gold" aria-hidden="true" />
                    <span>Pre-selected: {selectedTreatment}</span>
                  </div>
                ) : null}

                <h3 className="font-serif text-lg leading-snug font-bold text-ink sm:text-2xl">
                  Who would you like to consult with?
                </h3>
                <p className="mx-auto mt-1 max-w-lg text-[11px] leading-relaxed text-ink/70 sm:mt-1.5 sm:text-sm">
                  Every consultation and procedure is performed directly by
                  senior postgraduate dental faculty.
                </p>
              </div>

              {/* 3 Assistant Professor Cards */}
              <div className="mt-3 grid grid-cols-1 gap-2 sm:mt-5 sm:grid-cols-3 sm:gap-4">
                {CLINIC_CONFIG.specialists.map((specialist) => {
                  const isSelected = selectedDoctorId === specialist.id;
                  return (
                    <button
                      key={specialist.id}
                      type="button"
                      onClick={() => handleSelectDoctor(specialist.id)}
                      className={`group flex cursor-pointer flex-row items-center gap-3 rounded-2xl border-2 p-3 text-left transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:flex-col sm:items-center sm:gap-0 sm:p-4 sm:text-center ${
                        isSelected
                          ? "border-ink bg-[#F4EFE4] shadow-hard-sm"
                          : "border-ink/15 bg-white hover:border-ink hover:shadow-hard-sm"
                      }`}
                    >
                      <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border-2 border-gold bg-ink shadow-sm sm:h-20 sm:w-20">
                        <ShimmerImage
                          src={specialist.image}
                          alt={specialist.fullName}
                          variant="light"
                          fill
                          loading="lazy"
                          decoding="async"
                          quality={90}
                          sizes="(min-width: 640px) 80px, 48px"
                          className="object-cover object-top"
                        />
                      </div>

                      <div className="min-w-0 flex-1 sm:w-full sm:flex-none">
                        <p className="text-[9px] font-bold tracking-wider text-ink/65 uppercase sm:mt-2.5 sm:text-[10px] sm:text-ink/70">
                          {specialist.title}
                        </p>
                        <p className="truncate font-serif text-sm font-bold text-ink sm:mt-0.5 sm:whitespace-normal sm:text-base">
                          {specialist.name}
                        </p>
                        <p className="line-clamp-1 text-[11px] leading-snug text-ink/70 sm:mt-1 sm:line-clamp-2 sm:text-xs">
                          {specialist.focus}
                        </p>
                      </div>

                      <span className="inline-flex shrink-0 items-center gap-0.5 rounded-full border border-ink/20 bg-gold/25 px-2.5 py-1 text-[11px] font-bold text-ink sm:hidden">
                        <span>Select</span>
                        <ArrowRight className="h-3 w-3" aria-hidden="true" />
                      </span>

                      <span className="mt-3 hidden items-center gap-1 text-xs font-bold text-ink transition-transform group-hover:translate-x-0.5 sm:inline-flex">
                        <span>Select Dentist</span>
                        <ArrowRight className="h-3.5 w-3.5 text-gold-bright" aria-hidden="true" />
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* 4th Full-Width Dashed Option */}
              <button
                type="button"
                onClick={() => handleSelectDoctor(ANY_DOCTOR_ID)}
                className={`mt-2.5 flex w-full cursor-pointer items-center justify-between gap-2.5 rounded-xl border-2 border-dashed px-3.5 py-2.5 text-left text-xs font-bold text-ink transition hover:border-ink sm:mt-3.5 sm:gap-3 sm:px-4 sm:py-3.5 sm:text-sm ${
                  selectedDoctorId === ANY_DOCTOR_ID
                    ? "border-ink bg-gold/20"
                    : "border-ink/30 bg-[#F4EFE4]/70"
                }`}
              >
                <span>
                  Not sure which specialist? Continue with Any Available
                  Assistant Professor
                </span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          ) : step === 2 ? (
            /* PAGE 2 — Treatment Selection */
            <div>
              <div className="flex items-start justify-between gap-2 sm:flex-wrap sm:items-baseline">
                <div className="min-w-0">
                  <h3 className="font-serif text-lg leading-snug font-bold text-ink sm:text-2xl">
                    Select clinical service
                  </h3>
                  <p className="mt-0.5 text-[11px] text-ink/70 sm:text-sm">
                    <span className="sm:hidden">With </span>
                    <span className="hidden sm:inline">Showing treatments with </span>
                    <span className="font-semibold text-ink">
                      {selectedDoctorDisplay}
                    </span>
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="mt-1 shrink-0 cursor-pointer text-[11px] font-bold text-ink underline decoration-gold decoration-2 underline-offset-4 transition hover:text-ink/70 sm:mt-0 sm:text-xs"
                >
                  Change Dentist
                </button>
              </div>

              {/* 12 Treatments 2-Column Grid */}
              <div className="mt-3 grid grid-cols-2 gap-2 sm:mt-4 sm:gap-3.5">
                {CLINIC_CONFIG.treatments.map((treatment) => {
                  const isFocus = focusSlugs.includes(treatment.slug);
                  const isSelected = selectedTreatment === treatment.name;

                  return (
                    <button
                      key={treatment.slug}
                      type="button"
                      onClick={() => handleSelectTreatment(treatment.name)}
                      className={`group flex cursor-pointer flex-col justify-between rounded-xl border-2 p-2.5 text-left transition-all duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:p-4 ${
                        isSelected
                          ? "border-ink bg-[#F4EFE4] shadow-hard-sm"
                          : "border-ink/15 bg-white hover:border-ink hover:shadow-xs"
                      }`}
                    >
                      <div>
                        <div className="flex flex-col gap-1 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-2">
                          {isFocus ? (
                            <span className="order-1 self-start rounded-full bg-gold/30 px-1.5 py-0.5 text-[8px] font-bold tracking-wider text-ink uppercase sm:order-2 sm:bg-gold/25 sm:px-2 sm:text-[9px]">
                              <span className="sm:hidden">FOCUS</span>
                              <span className="hidden sm:inline">SPECIALIST FOCUS</span>
                            </span>
                          ) : null}
                          <span className="order-2 line-clamp-2 font-heading text-xs leading-snug font-extrabold text-ink sm:order-1 sm:line-clamp-none sm:text-base">
                            {treatment.name}
                          </span>
                        </div>

                        <p className="mt-1 line-clamp-1 text-[10px] leading-relaxed text-ink/70 sm:mt-1.5 sm:line-clamp-2 sm:text-xs">
                          {treatment.shortDesc}
                        </p>
                      </div>

                      <div className="mt-2 flex items-center justify-between gap-1 border-t border-ink/10 pt-1.5 sm:mt-3 sm:pt-2.5">
                        <span className="numeric-tabular truncate text-[10px] font-extrabold text-ink sm:text-xs">
                          {treatment.startingPrice === "Custom Assessment" ? (
                            <>
                              <span className="sm:hidden">Custom</span>
                              <span className="hidden sm:inline">Custom Assessment</span>
                            </>
                          ) : (
                            treatment.startingPrice
                          )}
                        </span>
                        <span className="inline-flex shrink-0 items-center gap-1 text-[10px] font-bold text-ink/75 group-hover:text-ink sm:text-[11px]">
                          <span className="hidden sm:inline">Select</span>
                          <ArrowRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Custom Inquiry Dashed Option */}
              <button
                type="button"
                onClick={() => handleSelectTreatment(CUSTOM_INQUIRY_TITLE)}
                className={`mt-2 flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border-2 border-dashed p-3 text-left transition hover:border-ink sm:mt-3.5 sm:p-4 ${
                  selectedTreatment === CUSTOM_INQUIRY_TITLE
                    ? "border-ink bg-gold/20"
                    : "border-ink/30 bg-[#F4EFE4]/70"
                }`}
              >
                <div>
                  <span className="inline-block rounded-full bg-ink px-2 py-0.5 text-[8px] font-bold tracking-wider text-gold uppercase sm:px-2.5 sm:text-[9px]">
                    CUSTOM INQUIRY
                  </span>
                  <p className="mt-1 font-heading text-xs font-extrabold text-ink sm:mt-1.5 sm:text-base">
                    {CUSTOM_INQUIRY_TITLE}
                  </p>
                  <p className="mt-0.5 text-[11px] text-ink/70 sm:text-xs">
                    Unsure which procedure you need or experiencing sudden tooth
                    pain? Start with a full clinical exam.
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-ink" aria-hidden="true" />
              </button>
            </div>
          ) : step === 3 ? (
            /* PAGE 3 — Date & Evening Timeslot */
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h3 className="font-serif text-xl font-bold text-ink sm:text-2xl">
                    Select Preferred Appointment Time
                  </h3>
                  <p className="mt-0.5 text-xs text-ink/70 sm:text-sm">
                    With{" "}
                    <span className="font-semibold text-ink">
                      {selectedDoctorDisplay}
                    </span>{" "}
                    for{" "}
                    <span className="font-semibold text-ink">
                      {selectedTreatment}
                    </span>
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="cursor-pointer text-xs font-bold text-ink underline decoration-gold decoration-2 underline-offset-4 transition hover:text-ink/70"
                >
                  Back to treatments
                </button>
              </div>

              {/* 1. CHOOSE DATE (Next 14 Mon–Sat dates) */}
              <div className="mt-5">
                <p className="flex items-center gap-1.5 text-[11px] font-bold tracking-[0.16em] text-ink/70 uppercase">
                  <Calendar className="h-3.5 w-3.5 text-gold-bright" aria-hidden="true" />
                  <span>1. CHOOSE DATE (MON &ndash; SAT)</span>
                </p>

                <div className="mt-2 flex gap-2.5 overflow-x-auto pb-2 no-scrollbar">
                  {clinicDates.map((dateOpt) => {
                    const isSelected = selectedDateIso === dateOpt.iso;
                    return (
                      <button
                        key={dateOpt.iso}
                        type="button"
                        onClick={() => setSelectedDateIso(dateOpt.iso)}
                        className={`flex min-w-[72px] shrink-0 cursor-pointer flex-col items-center rounded-xl border-2 p-2.5 text-center transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                          isSelected
                            ? "border-ink bg-ink text-cream shadow-hard-gold-sm"
                            : "border-ink/15 bg-white text-ink hover:border-ink"
                        }`}
                      >
                        <span
                          className={`text-[10px] font-bold uppercase ${
                            isSelected ? "text-gold" : "text-ink/55"
                          }`}
                        >
                          {dateOpt.weekday}
                        </span>
                        <span className="numeric-tabular mt-0.5 font-heading text-lg leading-tight font-extrabold">
                          {dateOpt.day}
                        </span>
                        <span
                          className={`text-[10px] font-medium ${
                            isSelected ? "text-cream/80" : "text-ink/55"
                          }`}
                        >
                          {dateOpt.month}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. CHOOSE EVENING TIMESLOT (Revealed once a date is picked) */}
              {selectedDateObj ? (
                <div className="mt-5">
                  <p className="flex items-center gap-1.5 text-[11px] font-bold tracking-[0.16em] text-ink/70 uppercase">
                    <Clock className="h-3.5 w-3.5 text-gold-bright" aria-hidden="true" />
                    <span>
                      2. CHOOSE EVENING TIMESLOT ({selectedDateObj.display})
                    </span>
                  </p>

                  <div className="mt-2 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    {CLINIC_CONFIG.timeSlots.map((slot) => {
                      const isSelected = selectedTime === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSelectedTime(slot)}
                          className={`numeric-tabular cursor-pointer rounded-xl border-2 px-3 py-2.5 text-xs font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:text-sm ${
                            isSelected
                              ? "border-ink bg-gold text-ink shadow-hard-sm"
                              : "border-ink/15 bg-white text-ink hover:border-ink"
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="mt-5 rounded-xl border border-dashed border-ink/20 bg-[#F4EFE4]/70 px-4 py-4 text-center text-xs text-ink/65">
                  Pick a preferred Monday&ndash;Saturday date above to view
                  available evening timeslots (5:00 PM &ndash; 8:00 PM).
                </div>
              )}

              {/* Footer Navigation */}
              <div className="mt-6 flex items-center justify-between gap-3 border-t border-ink/10 pt-4">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 border-ink/30 bg-white px-4 py-2.5 text-xs font-bold tracking-wider text-ink uppercase transition hover:border-ink sm:px-5"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>BACK</span>
                </button>

                <button
                  type="button"
                  disabled={!selectedDateObj || !selectedTime}
                  onClick={() => setStep(4)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 border-ink bg-gold px-5 py-2.5 text-xs font-bold tracking-wider text-ink uppercase shadow-hard-sm transition hover:-translate-y-0.5 hover:bg-gold-bright disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:translate-y-0 sm:px-6"
                >
                  <span>PROCEED TO YOUR INFO</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          ) : (
            /* PAGE 4 — Patient Contact Information */
            <form onSubmit={handleConfirmBooking}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h3 className="font-serif text-xl font-bold text-ink sm:text-2xl">
                    Your Contact Information
                  </h3>
                  <p className="mt-0.5 text-xs text-ink/70 sm:text-sm">
                    We&apos;ll prepare your{" "}
                    <span className="numeric-tabular font-semibold text-ink">
                      DEN-XXXX
                    </span>{" "}
                    consultation request to send on WhatsApp.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="cursor-pointer text-xs font-bold text-ink underline decoration-gold decoration-2 underline-offset-4 transition hover:text-ink/70"
                >
                  Back to schedule
                </button>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="modal-booking-name"
                    className="block text-xs font-bold tracking-wide text-ink uppercase"
                  >
                    Full Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="modal-booking-name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="e.g. Ahmad Khan"
                    value={fullName}
                    onChange={(event) => {
                      setFullName(event.target.value);
                      if (formError) setFormError(null);
                    }}
                    className="mt-1.5 w-full rounded-xl border-2 border-ink/20 bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-ink/40 outline-none transition focus:border-ink"
                  />
                </div>

                <div>
                  <label
                    htmlFor="modal-booking-phone"
                    className="block text-xs font-bold tracking-wide text-ink uppercase"
                  >
                    Phone / WhatsApp Number{" "}
                    <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="modal-booking-phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    placeholder="e.g. 03XX-XXXXXXX"
                    value={phone}
                    onChange={(event) => {
                      setPhone(event.target.value);
                      if (formError) setFormError(null);
                    }}
                    className="numeric-tabular mt-1.5 w-full rounded-xl border-2 border-ink/20 bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-ink/40 outline-none transition focus:border-ink"
                  />
                </div>
              </div>

              <div className="mt-3.5">
                <label
                  htmlFor="modal-booking-notes"
                  className="block text-xs font-bold tracking-wide text-ink uppercase"
                >
                  Special Clinical Requests / Symptoms (Optional)
                </label>
                <textarea
                  id="modal-booking-notes"
                  rows={2}
                  placeholder="Share any tooth sensitivity, pain, or questions before your visit..."
                  value={notes}
                  onChange={(event) => setNotes(event.target.value)}
                  className="mt-1.5 w-full resize-none rounded-xl border-2 border-ink/20 bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-ink/40 outline-none transition focus:border-ink"
                />
              </div>

              {formError ? (
                <p
                  role="alert"
                  className="mt-3 rounded-lg border border-red-300 bg-red-50 px-3 py-2 text-xs font-semibold text-red-700"
                >
                  {formError}
                </p>
              ) : null}

              {/* Consultation Booking Outline Summary Card */}
              <div className="mt-4 space-y-1.5 rounded-xl border border-ink/15 bg-[#F4EFE4] p-3.5 text-xs sm:p-4 sm:text-sm">
                <p className="text-[10px] font-bold tracking-[0.16em] text-ink/60 uppercase">
                  Consultation Booking Outline
                </p>
                <div className="flex justify-between gap-3 pt-1">
                  <span className="text-ink/65">Dentist</span>
                  <span className="font-bold text-ink text-right">
                    {selectedDoctorDisplay}
                  </span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-ink/65">Treatment</span>
                  <span className="font-bold text-ink text-right">
                    {selectedTreatment}
                  </span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-ink/65">Date &amp; Time</span>
                  <span className="numeric-tabular font-bold text-ink text-right">
                    {selectedDateObj?.display} at {selectedTime}
                  </span>
                </div>
              </div>

              {/* Footer Navigation */}
              <div className="mt-5 flex items-center justify-between gap-3 border-t border-ink/10 pt-4">
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 border-ink/30 bg-white px-4 py-2.5 text-xs font-bold tracking-wider text-ink uppercase transition hover:border-ink sm:px-5"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>BACK</span>
                </button>

                <button
                  type="submit"
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-ink bg-gold px-6 py-3 text-xs font-bold tracking-wider text-ink uppercase shadow-hard-sm transition hover:-translate-y-0.5 hover:bg-gold-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
                >
                  <span>OPEN WHATSAPP TO REQUEST</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
