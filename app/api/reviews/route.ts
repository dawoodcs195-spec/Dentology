import { NextResponse } from "next/server";
import { CLINIC_CONFIG, type PatientReview } from "@/config/clinic";

interface GooglePlaceReview {
  name?: string;
  rating?: number;
  relativePublishTimeDescription?: string;
  text?: {
    text?: string;
  };
  authorAttribution?: {
    displayName?: string;
  };
}

interface GooglePlaceDetailsResponse {
  rating?: number;
  userRatingCount?: number;
  reviews?: GooglePlaceReview[];
}

export interface ReviewsApiPayload {
  rating: number;
  totalReviews: number | null;
  reviews: PatientReview[];
}

const CACHE_HEADERS = {
  "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
};

function normalizeAuthor(name: string): string {
  return name.trim().toLowerCase().replace(/\s+/g, " ");
}

function getInitials(name: string): string {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return "DP";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function buildFallbackPayload(): ReviewsApiPayload {
  return {
    rating: CLINIC_CONFIG.rating,
    totalReviews: CLINIC_CONFIG.totalReviews,
    reviews: [...CLINIC_CONFIG.fallbackReviews],
  };
}

export async function GET() {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY?.trim();
  const placeId = process.env.GOOGLE_PLACE_ID?.trim();

  if (!apiKey || !placeId) {
    return NextResponse.json(buildFallbackPayload(), {
      status: 200,
      headers: CACHE_HEADERS,
    });
  }

  try {
    const response = await fetch(
      `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`,
      {
        headers: {
          "X-Goog-Api-Key": apiKey,
          "X-Goog-FieldMask": "rating,userRatingCount,reviews",
        },
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(8_000),
      }
    );

    if (!response.ok) {
      console.error(
        `[GET /api/reviews] Google Places API returned ${response.status}`
      );
      return NextResponse.json(buildFallbackPayload(), {
        status: 200,
        headers: CACHE_HEADERS,
      });
    }

    const data = (await response.json()) as GooglePlaceDetailsResponse;

    const liveReviews: PatientReview[] = (data.reviews ?? [])
      .map((item, idx): PatientReview | null => {
        const authorName = item.authorAttribution?.displayName?.trim() ?? "";
        const reviewText = item.text?.text?.trim() ?? "";
        if (!authorName || !reviewText) return null;

        const numericRating =
          typeof item.rating === "number" &&
          Number.isFinite(item.rating) &&
          item.rating >= 1 &&
          item.rating <= 5
            ? Math.round(item.rating)
            : 5;

        return {
          id: item.name ?? `google-review-${idx}`,
          authorName,
          initials: getInitials(authorName),
          treatmentLabel: "Verified Google Patient",
          rating: numericRating,
          relativeTime:
            item.relativePublishTimeDescription?.trim() || "Recently",
          text: reviewText,
        };
      })
      .filter((review): review is PatientReview => review !== null);

    // Merge live Google reviews ahead of fallbackReviews, deduplicating by normalized author name
    const seenAuthors = new Set<string>();
    const mergedReviews: PatientReview[] = [];

    for (const review of [...liveReviews, ...CLINIC_CONFIG.fallbackReviews]) {
      const key = normalizeAuthor(review.authorName);
      if (seenAuthors.has(key)) continue;
      seenAuthors.add(key);
      mergedReviews.push(review);
    }

    const resolvedRating =
      typeof data.rating === "number" && Number.isFinite(data.rating)
        ? Number(data.rating.toFixed(1))
        : CLINIC_CONFIG.rating;

    const resolvedTotal =
      typeof data.userRatingCount === "number" &&
      Number.isFinite(data.userRatingCount) &&
      data.userRatingCount > 0
        ? data.userRatingCount
        : CLINIC_CONFIG.totalReviews;

    const payload: ReviewsApiPayload = {
      rating: resolvedRating,
      totalReviews: resolvedTotal,
      reviews: mergedReviews,
    };

    return NextResponse.json(payload, {
      status: 200,
      headers: CACHE_HEADERS,
    });
  } catch (error) {
    console.error("[GET /api/reviews] Failed to fetch Google reviews:", error);
    return NextResponse.json(buildFallbackPayload(), {
      status: 200,
      headers: CACHE_HEADERS,
    });
  }
}
