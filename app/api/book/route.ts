import crypto from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { CLINIC_CONFIG, type TimeSlot } from "@/config/clinic";

interface BookingRequestBody {
  name?: unknown;
  phone?: unknown;
  treatment?: unknown;
  doctor?: unknown;
  date?: unknown;
  timeSlot?: unknown;
  notes?: unknown;
}

interface ValidatedBookingPayload {
  bookingId: string;
  name: string;
  phone: string;
  treatment: string;
  doctor: string;
  date: string;
  timeSlot: TimeSlot;
  notes: string;
  clinic: string;
  submittedAt: string;
}

function asTrimmedString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function generateBookingId(): string {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = crypto.randomBytes(4);
  let code = "";
  for (let i = 0; i < 4; i++) {
    code += alphabet[bytes[i] % alphabet.length];
  }
  return `DEN-${code}`;
}

function isValidDateString(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }
  const parsed = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().startsWith(value);
}

function isValidTimeSlot(value: string): value is TimeSlot {
  return (CLINIC_CONFIG.timeSlots as readonly string[]).includes(value);
}

export async function POST(request: NextRequest) {
  let rawBody: unknown;

  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      {
        success: false,
        error: "Invalid JSON payload.",
      },
      { status: 400 }
    );
  }

  if (!rawBody || typeof rawBody !== "object" || Array.isArray(rawBody)) {
    return NextResponse.json(
      {
        success: false,
        error: "Request body must be a JSON object.",
      },
      { status: 400 }
    );
  }

  const body = rawBody as BookingRequestBody;

  const name = asTrimmedString(body.name);
  const phone = asTrimmedString(body.phone);
  const treatment = asTrimmedString(body.treatment);
  const doctor = asTrimmedString(body.doctor);
  const date = asTrimmedString(body.date);
  const timeSlot = asTrimmedString(body.timeSlot);
  const notes = asTrimmedString(body.notes);

  const fieldErrors: Record<string, string> = {};

  if (name.length < 2) {
    fieldErrors.name = "Please provide your full name.";
  }

  const phoneDigits = phone.replace(/\D/g, "");
  if (phoneDigits.length < 7 || phoneDigits.length > 15) {
    fieldErrors.phone = "Please provide a valid phone or WhatsApp number.";
  }

  if (!treatment) {
    fieldErrors.treatment = "Please select a treatment.";
  }

  if (!date || !isValidDateString(date)) {
    fieldErrors.date = "Please select a valid appointment date (YYYY-MM-DD).";
  }

  if (!timeSlot || !isValidTimeSlot(timeSlot)) {
    fieldErrors.timeSlot = `Please select a valid clinic time slot (${CLINIC_CONFIG.timeSlots.join(", ")}).`;
  }

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      {
        success: false,
        error: "Please correct the highlighted booking fields.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const webhookUrl = process.env.N8N_WEBHOOK_URL;
  if (!webhookUrl) {
    console.error("[POST /api/book] Missing N8N_WEBHOOK_URL environment variable.");
    return NextResponse.json(
      {
        success: false,
        error: `Booking webhook is not configured. Please call or WhatsApp ${CLINIC_CONFIG.phone}.`,
      },
      { status: 500 }
    );
  }

  const bookingId = generateBookingId();

  const payload: ValidatedBookingPayload = {
    bookingId,
    name,
    phone,
    treatment,
    doctor,
    date,
    timeSlot: timeSlot as TimeSlot,
    notes,
    clinic: CLINIC_CONFIG.name,
    submittedAt: new Date().toISOString(),
  };

  try {
    const webhookResponse = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });

    if (!webhookResponse.ok) {
      const responseText = await webhookResponse.text().catch(() => "");
      console.error(
        `[POST /api/book] n8n webhook failed (${webhookResponse.status}): ${responseText.slice(0, 300)}`
      );
      return NextResponse.json(
        {
          success: false,
          error: `We could not confirm your booking right now. Please WhatsApp us at ${CLINIC_CONFIG.phone}.`,
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        bookingId,
      },
      { status: 200 }
    );
  } catch (error) {
    const isTimeout =
      error instanceof Error &&
      (error.name === "TimeoutError" || error.name === "AbortError");
    console.error("[POST /api/book] Error forwarding booking to n8n:", error);

    return NextResponse.json(
      {
        success: false,
        error: isTimeout
          ? `Booking request timed out. Please try again or WhatsApp ${CLINIC_CONFIG.phone}.`
          : `Unable to reach booking server. Please WhatsApp ${CLINIC_CONFIG.phone}.`,
      },
      { status: 502 }
    );
  }
}
