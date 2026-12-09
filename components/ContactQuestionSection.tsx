"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, RotateCcw } from "lucide-react";
import InteractiveMascot from "@/components/InteractiveMascot";
import { MaskedHeading } from "@/components/MotionReveal";
import { CLINIC_CONFIG } from "@/config/clinic";
import {
  animateStaggerReveal,
  gsap,
  prefersReducedMotion,
  registerMotionPlugins,
} from "@/lib/animations";
import thinkingToothImage from "@/public/images/thinking-tooth.webp";

const INPUT_CLASS =
  "w-full border-b border-ink/25 bg-transparent py-2.5 text-sm text-ink placeholder:text-ink/45 outline-none transition-colors focus:border-ink";

export default function ContactQuestionSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  useEffect(() => {
    registerMotionPlugins();

    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const leftItems = section.querySelectorAll("[data-contact-left]");
      if (leftItems.length) {
        animateStaggerReveal(leftItems, {
          trigger: section,
          y: 30,
          duration: 0.8,
          stagger: 0.09,
          start: "top 85%",
        });
      }

      const formCard = section.querySelector("[data-contact-card]");
      if (formCard) {
        animateStaggerReveal(formCard, {
          trigger: section,
          y: 40,
          duration: 0.85,
          delay: 0.14,
          start: "top 85%",
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedEmail = email.trim();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedPhone || !trimmedMessage) {
      return;
    }

    const lines = [
      `Assalam-o-Alaikum ${CLINIC_CONFIG.name},`,
      "I have a quick question from your website:",
      `• Name: ${trimmedName}`,
      `• Phone: ${trimmedPhone}`,
    ];

    if (trimmedEmail) {
      lines.push(`• Email: ${trimmedEmail}`);
    }
    if (trimmedSubject) {
      lines.push(`• Subject: ${trimmedSubject}`);
    }
    lines.push(`• Message: ${trimmedMessage}`);

    const whatsappNumber = CLINIC_CONFIG.phoneInternational.replace(/\D/g, "");
    const encodedMessage = encodeURIComponent(lines.join("\n"));
    const whatsappHref = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

    window.open(whatsappHref, "_blank", "noopener,noreferrer");
    setSubmittedUrl(whatsappHref);
  };

  const handleReset = () => {
    setName("");
    setPhone("");
    setEmail("");
    setSubject("");
    setMessage("");
    setSubmittedUrl(null);
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      aria-labelledby="contact-question-heading"
      className="paper-grain relative scroll-mt-24 overflow-hidden bg-ink py-14 text-cream sm:py-16 lg:py-24"
    >
      {/* Subtle ambient gold glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/3 h-72 w-72 rounded-full bg-gold/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Left Column — Mascot, Headline, Contact Details & Quick Actions */}
        <div className="flex flex-col items-center text-center lg:col-span-5 lg:items-start lg:text-left">
          <div
            data-contact-left
            className="mb-4 shrink-0 will-change-transform lg:mb-5"
          >
            <InteractiveMascot
              src={thinkingToothImage}
              alt="Dentology 3D thinking tooth mascot"
              variant="dark"
              sizes="(min-width: 1280px) 320px, (min-width: 1024px) 288px, (min-width: 640px) 240px, 208px"
              className="mx-auto lg:mx-0"
              imageClassName="h-auto w-52 sm:w-60 lg:w-72 xl:w-80"
            />
          </div>

          <MaskedHeading
            as="h2"
            id="contact-question-heading"
            className="font-serif text-4xl leading-[0.98] font-bold tracking-tight uppercase sm:text-5xl lg:text-[3.25rem]"
            lines={[
              <span key="still-have" className="text-cream">
                STILL HAVE A
              </span>,
              <span key="question" className="text-gold">
                QUESTION?
              </span>,
            ]}
          />

          <p
            data-contact-left
            className="mt-3 max-w-md text-sm leading-relaxed text-cream/80 will-change-transform sm:text-base"
          >
            Not sure which treatment fits your case? Send a quick message
            directly to our clinical desk and we&apos;ll guide you before your
            visit.
          </p>

          {/* Direct Contact Rows */}
          <dl
            data-contact-left
            className="mt-6 space-y-2.5 text-xs tracking-wide will-change-transform sm:text-sm"
          >
            <div className="flex flex-wrap items-baseline justify-center gap-2 lg:justify-start">
              <dt className="font-bold tracking-[0.14em] text-gold-soft uppercase">
                PHONE:
              </dt>
              <dd>
                <a
                  href={`tel:${CLINIC_CONFIG.phoneInternational}`}
                  className="numeric-tabular font-medium text-cream/90 transition-colors hover:text-gold"
                >
                  {CLINIC_CONFIG.phone}
                </a>
              </dd>
            </div>

            <div className="flex flex-wrap items-baseline justify-center gap-2 lg:justify-start">
              <dt className="font-bold tracking-[0.14em] text-gold-soft uppercase">
                EMAIL:
              </dt>
              <dd>
                <a
                  href={`mailto:${CLINIC_CONFIG.email}`}
                  className="font-medium text-cream/90 transition-colors hover:text-gold"
                >
                  {CLINIC_CONFIG.email}
                </a>
              </dd>
            </div>

            <div className="flex flex-wrap items-baseline justify-center gap-2 lg:justify-start">
              <dt className="font-bold tracking-[0.14em] text-gold-soft uppercase">
                ADDRESS:
              </dt>
              <dd className="font-medium text-cream/90">
                Flat No. 6-B, Arbab Plaza, Board Bazar, Peshawar
              </dd>
            </div>
          </dl>

          {/* Side-by-Side Quick Action Pills */}
          <div
            data-contact-left
            className="mt-7 flex w-full flex-wrap items-center justify-center gap-3.5 will-change-transform lg:justify-start"
          >
            <a
              href={CLINIC_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full border-2 border-ink bg-gold px-6 py-3.5 font-heading text-xs font-bold tracking-wider text-ink uppercase shadow-hard-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-gold-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:text-sm"
            >
              WHATSAPP US
            </a>

            <a
              href={`tel:${CLINIC_CONFIG.phoneInternational}`}
              className="inline-flex items-center justify-center rounded-full border-2 border-cream/80 px-6 py-3.5 font-heading text-xs font-bold tracking-wider text-cream uppercase transition-all duration-200 hover:bg-cream hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:text-sm"
            >
              CALL US
            </a>
          </div>
        </div>

        {/* Right Column — Warm Cream CONTACT US Card */}
        <div data-contact-card className="will-change-transform lg:col-span-7">
          <div className="rounded-2xl border-2 border-ink/80 bg-cream p-6 text-ink shadow-hard-sm sm:p-8 lg:p-10">
            <h3 className="mb-6 font-serif text-2xl font-bold tracking-wide text-ink uppercase sm:text-3xl">
              CONTACT US
            </h3>

            {submittedUrl ? (
              <div className="space-y-5 rounded-xl border border-ink/15 bg-white/70 p-6 text-center sm:p-8">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border-2 border-ink bg-gold text-ink shadow-hard-sm">
                  <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                </div>

                <p className="font-heading text-base font-bold text-ink sm:text-lg">
                  Your question is ready in WhatsApp &mdash; our team replies
                  shortly.
                </p>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-gold px-6 py-3 font-heading text-xs font-bold tracking-wider text-ink uppercase shadow-hard-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-gold-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
                  >
                    <span>Open WhatsApp Chat</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-ink bg-transparent px-5 py-3 font-heading text-xs font-bold tracking-wider text-ink uppercase transition-colors hover:bg-ink hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Send Another Message</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="contact-name" className="sr-only">
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Your name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    className={INPUT_CLASS}
                  />
                </div>

                <div>
                  <label htmlFor="contact-phone" className="sr-only">
                    Phone number
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    placeholder="Phone number"
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                    className={INPUT_CLASS}
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="sr-only">
                    Email (optional)
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="Email (optional)"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    className={INPUT_CLASS}
                  />
                </div>

                <div>
                  <label htmlFor="contact-subject" className="sr-only">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    placeholder="Subject (e.g., Treatment Question / Fee Inquiry)"
                    value={subject}
                    onChange={(event) => setSubject(event.target.value)}
                    className={INPUT_CLASS}
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="sr-only">
                    Your message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={3}
                    required
                    placeholder="Your message"
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    className={`${INPUT_CLASS} resize-y`}
                  />
                </div>

                <button
                  type="submit"
                  className="mt-6 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border-2 border-ink bg-gold py-4 font-heading text-xs font-bold tracking-widest text-ink uppercase shadow-hard-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-gold-bright focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink sm:text-sm"
                >
                  <span>SEND MESSAGE</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
