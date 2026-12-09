# Dentology Dental Clinic

[![Next.js](https://img.shields.io/badge/Next.js-16.5-111827?style=flat-square&logo=next.js&logoColor=D4AF37)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-111827?style=flat-square&logo=react&logoColor=D4AF37)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-111827?style=flat-square&logo=typescript&logoColor=D4AF37)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-111827?style=flat-square&logo=tailwind-css&logoColor=D4AF37)](https://tailwindcss.com/)
[![GSAP](https://img.shields.io/badge/GSAP-ScrollTrigger-111827?style=flat-square&logo=greensock&logoColor=D4AF37)](https://gsap.com/)

**Dentology Dental Clinic** is an editorial web platform and evening appointment booking application built for **Dentology** (Board Bazar, Peshawar) — an academic-led specialist dental clinic directed by university Assistant Professors across Implants, Oral Surgery, Cosmetics, and Restorative Dentistry.

---

## Visual Preview

### Desktop Hero & Navigation

![Dentology Editorial Hero — Desktop](docs/screenshots/hero-desktop.webp)

### Core Desktop Experiences

| Transparent Treatments Track (GSAP ScrollTrigger) | Interactive Clinical Results (Before / After Sliders) |
| :---: | :---: |
| ![Transparent Treatments & Starting Estimates](docs/screenshots/treatments-desktop.webp) | ![Real Clinical Results & Interactive Sliders](docs/screenshots/results-desktop.webp) |

### 4-Page Interactive Booking Modal

![Dentology 4-Page Interactive Booking Modal](docs/screenshots/booking-modal-desktop.webp)

### Mobile-First Experience

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/screenshots/mobile-hero.webp" alt="Dentology Mobile Hero Sheet" width="280" />
      <br />
      <sub><strong>Mobile Hero</strong> — Full-bleed clinic photo, circular menu trigger &amp; overlapping dark editorial sheet</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/screenshots/mobile-booking.webp" alt="Dentology Mobile Booking Modal" width="280" />
      <br />
      <sub><strong>Mobile Booking Modal</strong> — Single-screen specialist picker with compact 4-step progress bar</sub>
    </td>
  </tr>
</table>

---

## Key Engineering & Design Highlights

- **Editorial Design System & Custom SVG Grain Engine**  
  Built on a deep obsidian (`#111827`), warm cream (`#FBF6EE`), and brushed gold (`#D4AF37`) token palette in `app/globals.css`. Dark canvas sections use a custom 3D bump-mapped SVG `<feTurbulence>` + `<feDiffuseLighting>` texture (`.paper-grain`) isolated via CSS stacking contexts (`isolation: isolate`, `::before` at `z-index: -1`) so section backgrounds remain tactile while foreground cards stay razor-clean.
- **Sweeping S-Curve Hero & Split-Exit Navigation**  
  A 42% / 58% asymmetric desktop hero (`HeroSection.tsx`) pairs a masked GSAP headline reveal with a normalized `objectBoundingBox` diagonal S-curve SVG clip path (`#hero-wave`) accented by a double-line gold ribbon. The floating header (`Navbar.tsx`) animates its logo left and action buttons right out of view on scroll down.
- **GSAP ScrollTrigger Choreography**  
  Vertical-scroll-driven horizontal treatment showcase (`ServicesTrack.tsx`) synchronized with `Lenis` inertial scrolling (`SmoothScroll.tsx`), pinning on desktop (`md+`) to glide through 12 clinical procedures featuring custom 3D `.webp` illustrations and transparent PKR starting estimates, while gracefully falling back to touch-snap scrolling on mobile.
- **Interactive Clinical Results Gallery**  
  An 8-case horizontal showcase (`BeforeAfterSection.tsx`) with native horizontal track scrolling, directional arrows, and live progress indicator — featuring pointer- and keyboard-accessible drag-to-compare Before/After sliders (`Cases 01–07`) alongside a single-frame clinical outcome card (`Case 08`).
- **4-Page Interactive Booking Modal & Instant Pass (`DEN-XXXX`)**  
  Global booking modal (`BookingModalContext.tsx` + `BookingModal.tsx`) with smart shortcut routing from specialist and treatment cards, Mon–Sat date generation (skipping Sundays), evening time slots (`5:00 PM – 8:30 PM`), instant `DEN-XXXX` confirmation codes, and direct pre-filled WhatsApp handoff — alongside validated `POST /api/book` webhook support (`app/api/book/route.ts`).
- **Live Cached Google Reviews & Dedicated Location Section**  
  Hourly-cached Google Places API route (`GET /api/reviews`) with curated fallback reviews powering an auto-sliding marquee (`GoogleReviewsSection.tsx`), paired with an interactive embedded Google Map (`LocationSection.tsx`), organic SVG wave section transitions (`OrganicWaveDivider.tsx`), and interactive 3D tooth mascots (`InteractiveMascot.tsx`).
- **Config-Driven Architecture & Local SEO**  
  Single-source-of-truth clinic metadata, Assistant Professor faculty profiles, 12-item treatment catalog, 8 clinical cases, verified Google Maps coordinates/embeds, and static image imports centralized in `config/clinic.ts`, powering both UI components, `schema.org/Dentist` JSON-LD (`app/layout.tsx`), and the reception-desk QR review route (`/review`).

---

## Tech Stack

| Layer | Technology | Role |
| --- | --- | --- |
| **Framework** | Next.js 16 (App Router) | Static prerendering, Cache Components, Turbopack, API Route Handlers |
| **UI Library** | React 19 | Interactive client islands & Server Component composition |
| **Language** | TypeScript 5 | End-to-end strict typing across config, UI, and API validation |
| **Styling** | Tailwind CSS v4 | Design tokens (`@theme inline`), editorial typography, responsive layouts |
| **Motion & Scroll** | GSAP + ScrollTrigger, Lenis | Pinned horizontal treatment track, masked hero reveals, smooth inertial scroll |
| **Icons** | Lucide React | Crisp minimal UI iconography + custom inline brand SVGs |
| **Deployment** | Vercel | Zero-config Next.js production hosting & server-side env management |

---

## Project Structure

```text
dentology/
├── app/
│   ├── api/book/route.ts          # Validated POST /api/book route forwarding to private webhook
│   ├── api/reviews/route.ts       # Hourly-cached GET /api/reviews Google Places route with fallback
│   ├── review/page.tsx            # Mobile-first reception desk QR Google review route (/review)
│   ├── apple-icon.png & icon.png  # Trimmed rounded-square brand touch icon & favicon
│   ├── globals.css                # Palette tokens, .paper-grain SVG bump-map engine & keyframes
│   ├── layout.tsx                 # Fonts, Lenis SmoothScroll, BookingModalProvider, SEO & JSON-LD
│   └── page.tsx                   # Main clinic landing page composition
├── components/
│   ├── TopMarquee.tsx             # Fixed clickable free-checkup & clinic hours marquee banner
│   ├── Navbar.tsx                 # Split left/right scroll-exit header & compact 2-column drawer
│   ├── HeroSection.tsx            # 42/58 S-curve gold-ribbon hero with mobile overlapping sheet
│   ├── ServicesTrack.tsx          # Desktop GSAP horizontal 12-treatment track & mobile 2-col grid
│   ├── SpecialistsSection.tsx     # 3 Assistant Professor faculty cards with booking handoff
│   ├── BeforeAfterSection.tsx     # 8-case horizontal gallery (Cases 01–07 sliders + Case 08)
│   ├── LocationSection.tsx        # Dedicated Board Bazar address card & embedded Google Map
│   ├── GoogleReviewsSection.tsx   # Auto-sliding Google Reviews marquee with organic wave borders
│   ├── HowItWorksSection.tsx      # 3-step progressive-gold booking workflow cards
│   ├── FaqSection.tsx             # Accessible 4-item patient FAQ accordion
│   ├── ContactQuestionSection.tsx # Quick clinical inquiry form with direct WhatsApp handoff
│   ├── BookingModal.tsx           # 4-page interactive booking popup & instant DEN-XXXX pass
│   ├── BookingModalContext.tsx    # Global booking modal state & smart shortcut routing
│   ├── InteractiveMascot.tsx      # 3D cursor tilt, gold halo & tap-wiggle wrapper for 3D mascots
│   ├── MotionReveal.tsx           # Reusable GSAP masked display heading & line reveals
│   ├── OrganicWaveDivider.tsx     # Seamless smooth organic SVG wave section boundaries
│   ├── Footer.tsx                 # Editorial 3-column desktop & centered mobile footer
│   ├── WhatsAppFab.tsx            # Compact floating bottom-right WhatsApp button
│   └── SmoothScroll.tsx           # Lenis + GSAP ScrollTrigger synchronization & hero scroll helper
├── config/
│   └── clinic.ts                  # Single source of truth for clinic info, faculty, cases & media
├── docs/
│   └── screenshots/               # Optimized desktop & mobile .webp previews for README showcase
├── lib/
│   └── animations.ts              # Shared GSAP + ScrollTrigger helpers & reduced-motion utilities
├── public/
│   ├── favicon-32x32.png          # 32x32 rounded-square browser tab favicon
│   └── images/
│       ├── treatments/            # 12 custom 3D .webp procedure illustrations
│       ├── case-1..7-{before,after}.webp & case-8.webp  # 8 verified patient clinical cases
│       ├── dr-sajid.webp, dr-ali.webp, dr-usama.webp    # Assistant Professor portraits
│       ├── clinic-hero.jpeg, clinic 2.webp              # Clinic operatory & suite photography
│       ├── dentology-logo.png, dentology-icon.webp      # Brand wordmark & emblem source
│       └── *-3d.webp, thinking-tooth.webp, footer-mascot.webp # Transparent 3D tooth mascots
├── .env.example                   # Safe environment variable template (no live secrets)
├── next.config.ts                 # Next.js configuration (Cache Components, unoptimized images)
└── package.json
```

---

## Local Setup & Scripts

### 1. Install Dependencies

Requires **Node.js 20+** and **npm 10+**:

```bash
git clone https://github.com/dawoodcs195-spec/Dentology.git
cd Dentology
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env.local` and supply your server-side booking webhook URL (excluded from Git via `.gitignore`):

```bash
cp .env.example .env.local
```

```env
N8N_WEBHOOK_URL=https://your-n8n-instance.example.com/webhook/dentology-booking
```

### 3. Available Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local Next.js Turbopack development server at `http://localhost:3000` |
| `npm run build` | Run TypeScript checks and build the optimized production bundle |
| `npm run start` | Serve the compiled production build locally |
| `npm run lint` | Lint the codebase with ESLint (`eslint-config-next`) |
| `npx tsc --noEmit` | Run strict standalone TypeScript type checking |

---

## Deployment

Deploy directly on **Vercel**:

1. Import `dawoodcs195-spec/Dentology` into Vercel.
2. Add `N8N_WEBHOOK_URL` under **Project Settings → Environment Variables**.
3. Deploy using the default Next.js build preset (`npm run build`).
