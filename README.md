# Dentology Dental Clinic

[![Next.js](https://img.shields.io/badge/Next.js-16.5-111827?style=flat-square&logo=next.js&logoColor=D4AF37)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-111827?style=flat-square&logo=react&logoColor=D4AF37)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-111827?style=flat-square&logo=typescript&logoColor=D4AF37)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-111827?style=flat-square&logo=tailwind-css&logoColor=D4AF37)](https://tailwindcss.com/)
[![GSAP](https://img.shields.io/badge/GSAP-ScrollTrigger-111827?style=flat-square&logo=greensock&logoColor=D4AF37)](https://gsap.com/)

> Official production website, transparent treatment directory, clinical results showcase, and live evening appointment booking platform for **Dentology Dental Clinic** — an academic-led specialist dental clinic at **Arbab Plaza, Board Bazar, Peshawar, Pakistan**.

---

## Overview

Dentology Dental Clinic delivers specialist care in **Implants, Oral Surgery, Cosmetics, and Restorative Dentistry**, performed directly by university Assistant Professors. This web application pairs a luxury obsidian-charcoal, warm-cream, and gold editorial aesthetic with smooth inertial scrolling, real clinical photography, and an automated server-side booking pipeline that generates instant `DEN-XXXX` Digital Appointment Passes.

### Key Highlights

- **Luxury Editorial Design System** — Custom CSS design tokens (`--color-ink`, `--color-gold`, `--color-gold-soft`, `--color-sand`, `--color-cream`, `--color-whatsapp`), tactile SVG `<feTurbulence>` `.paper-grain` surfaces, hard offset card shadows, and Google Fonts (`Plus Jakarta Sans`, italic `Playfair Display`, and tabular `Inter`).
- **Inertial Smooth Scrolling & Motion** — `Lenis` smooth scroll synchronized with `GSAP` `ScrollTrigger` (`components/SmoothScroll.tsx`), honoring `prefers-reduced-motion`.
- **43% / 57% Asymmetric Wave Hero** — Masked line-by-line editorial headline reveal paired with an organic SVG `#hero-wave` double-gold-stroked clinic photo wipe (`components/HeroSection.tsx`).
- **Pinned Horizontal Services Track** — All 12 core dental treatments with transparent PKR starting estimates; pins and scrubs horizontally via `GSAP` `ScrollTrigger` on desktop (`md+`) and gracefully switches to a native snap swipe carousel on mobile (`components/ServicesTrack.tsx`).
- **Academic Specialists Showcase** — Equal-height faculty cards for all 3 Assistant Professors with head-and-shoulders portraits, postgraduate credentials, clinical focus, and one-click doctor pre-selection into the booking form (`components/SpecialistsSection.tsx`).
- **Interactive Before & After Gallery (`#results`)** — Mouse-draggable, mobile-touch, and keyboard-accessible (`role="slider"`) comparison sliders showcasing actual patient transformations (`components/BeforeAfterSection.tsx`).
- **Live Server-Side Booking Pipeline (`POST /api/book`)** — Validates patient details, evening time slots (`5:00 PM` – `8:00 PM`, Mon–Sat), and forwards requests server-side to an external n8n webhook configured via environment variables. Issues a `DEN-XXXX` **Digital Appointment Pass** with one-tap pre-filled WhatsApp confirmation (`components/BookingSection.tsx`, `app/api/book/route.ts`).
- **Local SEO & Structured Data** — Next.js `Metadata`, OpenGraph/Twitter tags, and `schema.org/Dentist` JSON-LD with exact `GeoCoordinates`, Arbab Plaza address, opening hours, faculty, and treatment offer catalog (`app/layout.tsx`).
- **Reception Desk QR Review Page (`/review`)** — Mobile-first route designed for printed clinic QR stands, routing patients directly to Dentology's verified Google Maps listing or WhatsApp feedback channel (`app/review/page.tsx`).

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| **Framework** | Next.js 16 (App Router, Turbopack, Cache Components) |
| **UI & Styling** | React 19, TypeScript 5, Tailwind CSS v4, `lucide-react` |
| **Animation & Scroll** | GSAP (`ScrollTrigger`), Lenis |
| **Typography** | `next/font/google` (`Plus Jakarta Sans`, `Playfair Display`, `Inter`) |
| **Booking Backend** | Next.js Route Handler (`POST /api/book`) → n8n Webhook |

---

## Project Structure

```text
dentology/
├── app/
│   ├── api/book/route.ts      # Server-side validated booking proxy to n8n webhook
│   ├── review/page.tsx        # Mobile-first Reception Desk QR review page (/review)
│   ├── globals.css            # Design tokens, .paper-grain texture, shadow & marquee utilities
│   ├── layout.tsx             # Fonts, SmoothScroll wrapper, Metadata & Dentist JSON-LD
│   └── page.tsx               # Main clinic homepage composition
├── components/
│   ├── TopMarquee.tsx         # Fixed evening hours & clinic info announcement marquee
│   ├── Navbar.tsx             # Scroll-aware floating header & blurred obsidian menu drawer
│   ├── HeroSection.tsx        # 43%/57% asymmetric organic wave hero with GSAP reveals
│   ├── ServicesTrack.tsx      # Pinned horizontal 12-treatment track (desktop) / swipe carousel (mobile)
│   ├── SpecialistsSection.tsx # 3 Assistant Professor faculty cards with doctor pre-selection
│   ├── BeforeAfterSection.tsx # Interactive draggable Before/After patient comparison sliders
│   ├── HowItWorksSection.tsx  # 3 staggered progressive-gold booking workflow cards
│   ├── FaqSection.tsx         # Accessible 4-item clinic FAQ accordion
│   ├── BookingSection.tsx     # Clinic preview, Board Bazar Google Map, live form & DEN-XXXX pass
│   ├── Footer.tsx             # Dark charcoal clinic footer with quick links & /review link
│   ├── WhatsAppFab.tsx        # Floating bottom-right WhatsApp quick-action button
│   └── SmoothScroll.tsx       # Client-side Lenis + GSAP ScrollTrigger provider
├── config/
│   └── clinic.ts              # Centralized typed config (hours, specialists, treatments, cases, maps)
├── public/images/             # Clinic logo, interior photography, doctor portraits & case pairs
├── .env.example               # Safe environment variable template (no secrets)
└── package.json
```

---

## Getting Started

### Prerequisites

- **Node.js** `20+` (tested on Node `24`)
- **npm** `10+`

### 1. Clone & Install

```bash
git clone https://github.com/dawoodcs195-spec/Dentology.git
cd Dentology
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env.local` and set your private server-side booking webhook URL:

```bash
cp .env.example .env.local
```

```env
N8N_WEBHOOK_URL=https://your-n8n-instance.example.com/webhook/dentology-booking
```

> **Security Note:** `.env.local` and all `.env*` files (except `.env.example`) are excluded via `.gitignore`. Never commit live webhook endpoints, tokens, or API credentials to version control. Because `N8N_WEBHOOK_URL` has no `NEXT_PUBLIC_` prefix, it is only read server-side inside `app/api/book/route.ts` and is never exposed to the browser bundle.

### 3. Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) for the main clinic site and [http://localhost:3000/review](http://localhost:3000/review) for the reception desk QR review page.

---

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js Turbopack development server |
| `npm run build` | Compile and build the optimized production bundle |
| `npm run start` | Run the production build locally |
| `npm run lint` | Run ESLint across the codebase |
| `npx tsc --noEmit` | Run strict TypeScript type checking |

---

## Customization

All clinic details are centralized in [`config/clinic.ts`](config/clinic.ts):

- **Contact & Hours:** Update `phone`, `phoneInternational`, `whatsappUrl`, `hours`, and `timeSlots` in one place to update every UI component, WhatsApp pass, and JSON-LD script automatically.
- **Treatments & Starting Estimates:** Edit the `treatments` array (categories, starting PKR estimates, and descriptions).
- **Specialists & Clinical Cases:** Update `specialists` and `beforeAfterCases` along with their `.webp` assets in `public/images/`.
- **Google Maps:** Update `CLINIC_CONFIG.maps` (`embedUrl`, `placeUrl`, `shareUrl`, `latitude`, `longitude`).

---

## Deployment

Deploy seamlessly on **Vercel** or any Node.js hosting platform:

1. Connect the repository to your hosting provider.
2. Add `N8N_WEBHOOK_URL` under your platform's **Environment Variables** settings (Production & Preview).
3. Run the default Next.js build (`npm run build`).

---

## License

Proprietary — built for **Dentology Dental Clinic**, Arbab Plaza, Board Bazar, Peshawar. All clinic photography and branding remain the property of Dentology Dental Clinic.
