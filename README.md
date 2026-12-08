# Dentology Dental Clinic

[![Next.js](https://img.shields.io/badge/Next.js-16.5-111827?style=flat-square&logo=next.js&logoColor=D4AF37)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-111827?style=flat-square&logo=react&logoColor=D4AF37)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-111827?style=flat-square&logo=typescript&logoColor=D4AF37)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-111827?style=flat-square&logo=tailwind-css&logoColor=D4AF37)](https://tailwindcss.com/)
[![GSAP](https://img.shields.io/badge/GSAP-ScrollTrigger-111827?style=flat-square&logo=greensock&logoColor=D4AF37)](https://gsap.com/)

**Dentology Dental Clinic** is an editorial web platform and evening appointment booking application built for **Dentology** (Board Bazar, Peshawar) — an academic-led specialist dental clinic directed by university Assistant Professors across Implants, Oral Surgery, Cosmetics, and Restorative Dentistry.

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
- **Instant Evening Booking Pass (`POST /api/book`)**  
  Interactive evening slot selector (`Mon–Sat, 5:00 PM – 8:30 PM`, `BookingSection.tsx`) with specialist/treatment pre-selection, server-side validation, and private webhook forwarding (`app/api/book/route.ts`) that issues instant `DEN-XXXX` confirmation codes with one-tap pre-filled WhatsApp handoff.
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
│   ├── review/page.tsx            # Mobile-first reception desk QR Google review route (/review)
│   ├── globals.css                # Palette tokens, .paper-grain SVG bump-map engine & utilities
│   ├── layout.tsx                 # Fonts, Lenis SmoothScroll wrapper, SEO Metadata & JSON-LD
│   └── page.tsx                   # Main clinic landing page composition
├── components/
│   ├── TopMarquee.tsx             # Fixed clinic hours, location & WhatsApp marquee banner
│   ├── Navbar.tsx                 # Split left/right scroll-exit header & blurred obsidian drawer
│   ├── HeroSection.tsx            # 42/58 S-curve gold-ribbon hero with GSAP masked reveal
│   ├── ServicesTrack.tsx          # GSAP ScrollTrigger horizontal 12-treatment 3D card showcase
│   ├── SpecialistsSection.tsx     # 3 Assistant Professor faculty cards with booking handoff
│   ├── BeforeAfterSection.tsx     # 8-case horizontal gallery (Cases 01–07 sliders + Case 08)
│   ├── HowItWorksSection.tsx      # 3-step progressive-gold booking workflow cards
│   ├── FaqSection.tsx             # Accessible 4-item patient FAQ accordion
│   ├── BookingSection.tsx         # Suite preview, verified Board Bazar map & DEN-XXXX booking form
│   ├── Footer.tsx                 # Seamless 3-column editorial footer with gold emblem & 3D mascot
│   ├── WhatsAppFab.tsx            # Compact floating bottom-right WhatsApp button
│   └── SmoothScroll.tsx           # Lenis + GSAP ScrollTrigger synchronization provider
├── config/
│   └── clinic.ts                  # Single source of truth for clinic info, faculty, cases & media
├── public/
│   └── images/
│       ├── treatments/            # 12 custom 3D .webp procedure illustrations
│       ├── case-1..7-{before,after}.webp & case-8.webp  # 8 verified patient clinical cases
│       ├── dr-sajid.webp, dr-ali.webp, dr-usama.webp    # Assistant Professor portraits
│       ├── clinic-hero.jpeg, clinic 2.webp              # Clinic operatory & suite photography
│       ├── dentology-logo.png                           # Brand wordmark & tooth logo
│       └── footer-mascot.webp                           # Transparent 3D smiling tooth mascot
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
