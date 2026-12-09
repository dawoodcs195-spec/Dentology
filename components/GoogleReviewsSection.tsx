"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import type { ReviewsApiPayload } from "@/app/api/reviews/route";
import { MaskedHeading } from "@/components/MotionReveal";
import OrganicWaveDivider from "@/components/OrganicWaveDivider";
import { CLINIC_CONFIG, type PatientReview } from "@/config/clinic";
import {
  animateStaggerReveal,
  gsap,
  prefersReducedMotion,
  registerMotionPlugins,
} from "@/lib/animations";

function GoogleGIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1Z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23Z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62Z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53Z"
      />
    </svg>
  );
}

function GoldStarIcon({
  filled = true,
  className = "h-3.5 w-3.5",
}: {
  filled?: boolean;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill={filled ? "#F59E0B" : "none"}
      stroke="#F59E0B"
      strokeWidth={filled ? 0 : 1.5}
      aria-hidden="true"
      className={className}
    >
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 0 0 .95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.367 2.447a1 1 0 0 0-.364 1.118l1.286 3.957c.3.921-.755 1.688-1.54 1.118l-3.367-2.447a1 1 0 0 0-1.176 0l-3.367 2.447c-.784.57-1.838-.197-1.539-1.118l1.285-3.957a1 1 0 0 0-.364-1.118L2.063 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 0 0 .95-.69l1.286-3.957Z" />
    </svg>
  );
}

function ReviewCard({ review }: { review: PatientReview }) {
  const starCount = Math.min(5, Math.max(1, Math.round(review.rating)));

  return (
    <article className="flex w-[275px] shrink-0 flex-col justify-between rounded-2xl border border-ink/15 bg-white p-4 text-left shadow-sm sm:w-[320px] sm:p-5">
      <div>
        {/* Top Row: 5 Gold Stars + Google G */}
        <div className="flex items-center justify-between gap-2">
          <div
            aria-label={`${starCount} out of 5 stars`}
            className="flex items-center gap-0.5"
          >
            {Array.from({ length: 5 }).map((_, idx) => (
              <GoldStarIcon
                key={idx}
                filled={idx < starCount}
                className="h-3.5 w-3.5"
              />
            ))}
          </div>
          <GoogleGIcon className="h-4 w-4 shrink-0" />
        </div>

        {/* Review Quote */}
        <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-ink/85 sm:text-[13px]">
          &ldquo;{review.text}&rdquo;
        </p>
      </div>

      {/* Bottom Reviewer Metadata */}
      <div className="mt-4 flex items-center justify-between gap-2 border-t border-ink/10 pt-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            aria-hidden="true"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink text-[11px] font-bold tracking-wide text-cream"
          >
            {review.initials}
          </span>
          <div className="min-w-0">
            <p className="truncate text-xs font-bold text-ink">
              {review.authorName}
            </p>
            <p className="truncate text-[10px] text-ink/60">
              {review.treatmentLabel}
            </p>
          </div>
        </div>

        <span className="shrink-0 whitespace-nowrap text-[10px] text-ink/50">
          {review.relativeTime}
        </span>
      </div>
    </article>
  );
}

export default function GoogleReviewsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [rating, setRating] = useState<number>(CLINIC_CONFIG.rating);
  const [totalReviews, setTotalReviews] = useState<number | null>(
    CLINIC_CONFIG.totalReviews
  );
  const [reviews, setReviews] = useState<readonly PatientReview[]>(
    CLINIC_CONFIG.fallbackReviews
  );

  // Hydrate live cached Google Places reviews (hourly cached via GET /api/reviews)
  useEffect(() => {
    let cancelled = false;

    fetch("/api/reviews")
      .then((res) => (res.ok ? (res.json() as Promise<ReviewsApiPayload>) : null))
      .then((data) => {
        if (cancelled || !data) return;
        if (typeof data.rating === "number" && Number.isFinite(data.rating)) {
          setRating(data.rating);
        }
        if (
          data.totalReviews === null ||
          (typeof data.totalReviews === "number" && data.totalReviews > 0)
        ) {
          setTotalReviews(data.totalReviews);
        }
        if (Array.isArray(data.reviews) && data.reviews.length > 0) {
          setReviews(data.reviews);
        }
      })
      .catch(() => {
        // Keep fallbackReviews silently on transient failure
      });

    return () => {
      cancelled = true;
    };
  }, []);

  // Smooth GSAP ScrollTrigger entrance for header & summary strip
  useEffect(() => {
    registerMotionPlugins();

    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const revealItems = section.querySelectorAll("[data-reviews-reveal]");
      if (revealItems.length) {
        animateStaggerReveal(revealItems, {
          trigger: section,
          y: 24,
          duration: 0.75,
          stagger: 0.09,
          start: "top 86%",
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  const googleReviewsHref =
    CLINIC_CONFIG.maps.googleReviewsUrl ?? CLINIC_CONFIG.maps.placeUrl;
  const formattedRating = rating.toFixed(1);

  return (
    <section
      ref={sectionRef}
      id="reviews"
      aria-labelledby="reviews-heading"
      className="paper-grain relative overflow-hidden bg-ink text-ink"
    >
      {/* Top Smooth Organic Wave: Dark .paper-grain -> Warm Cream Band */}
      <OrganicWaveDivider edge="top" surface="cream" />

      {/* Compact Half-Screen Warm Cream Reviews Band */}
      <div className="bg-cream py-7 sm:py-9 lg:py-11">
        {/* Centered Editorial Header */}
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <div data-reviews-reveal className="will-change-transform">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-white px-3 py-1 text-[10px] font-bold tracking-widest text-ink uppercase shadow-2xs">
              <GoogleGIcon className="h-3.5 w-3.5" />
              <span>GOOGLE REVIEWS</span>
            </span>
          </div>

          <MaskedHeading
            as="h2"
            id="reviews-heading"
            className="mt-2 font-serif text-2xl font-bold tracking-tight text-ink sm:text-3xl lg:text-4xl"
            lines={[
              <>
                What Patients{" "}
                <span className="text-gold">Say</span> on Google
              </>,
            ]}
          />

          <p
            data-reviews-reveal
            className="mt-1 text-xs text-ink/70 will-change-transform sm:text-sm"
          >
            Verified patient feedback straight from our Google Business Profile.
          </p>
        </div>

        {/* Compact Summary Strip */}
        <div
          data-reviews-reveal
          className="mx-auto mt-5 max-w-5xl px-4 will-change-transform"
        >
          <div className="flex flex-col items-center justify-between gap-3 rounded-2xl border border-ink/15 bg-[#F4EFE4] px-4 py-3 sm:flex-row sm:px-6 sm:py-3.5">
            {/* Left: Google Logo + 5.0 / 5 + Stars + Count */}
            <div className="flex items-center gap-3">
              <GoogleGIcon className="h-7 w-7 shrink-0" />
              <div className="text-left">
                <div className="flex items-center gap-2">
                  <span className="numeric-tabular font-heading text-base font-extrabold text-ink sm:text-lg">
                    {formattedRating} / 5
                  </span>
                  <div
                    aria-label={`Rated ${formattedRating} out of 5 stars on Google`}
                    className="flex items-center gap-0.5"
                  >
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <GoldStarIcon key={idx} className="h-3.5 w-3.5" />
                    ))}
                  </div>
                </div>
                <p className="text-[11px] font-medium text-ink/65">
                  {totalReviews !== null
                    ? `Based on ${totalReviews}+ Google Reviews`
                    : "Based on Google Reviews"}
                </p>
              </div>
            </div>

            {/* Right: Compact Action Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <a
                href={googleReviewsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2.5 text-xs font-semibold text-cream transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <span>Read All Reviews on Google</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <a
                href={googleReviewsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-ink/30 bg-white px-4 py-2.5 text-xs font-semibold text-ink transition hover:border-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
              >
                <span>Leave Us a Review</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Infinite Auto-Sliding Review Track */}
        <div
          aria-label="Patient Google reviews carousel"
          className="mt-6 overflow-hidden lg:[mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]"
        >
          <div className="animate-reviews-marquee hover:[animation-play-state:paused] active:[animation-play-state:paused] focus-within:[animation-play-state:paused]">
            {/* Primary Set */}
            <div className="flex shrink-0 items-stretch gap-4 pr-4 sm:gap-5 sm:pr-5">
              {reviews.map((review) => (
                <ReviewCard key={`set1-${review.id}`} review={review} />
              ))}
            </div>

            {/* Duplicated Set for Seamless -50% Loop */}
            <div
              aria-hidden="true"
              className="flex shrink-0 items-stretch gap-4 pr-4 sm:gap-5 sm:pr-5"
            >
              {reviews.map((review) => (
                <ReviewCard key={`set2-${review.id}`} review={review} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Smooth Organic Wave: Warm Cream Band -> Dark .paper-grain (HowItWorksSection) */}
      <OrganicWaveDivider edge="bottom" surface="cream" />
    </section>
  );
}
