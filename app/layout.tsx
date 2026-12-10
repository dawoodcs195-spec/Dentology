import type { Metadata } from "next";
import {
  Inter,
  Playfair_Display,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { BookingModalProvider } from "@/components/BookingModalContext";
import SmoothScroll from "@/components/SmoothScroll";
import { CLINIC_CONFIG } from "@/config/clinic";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-playfair-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Dentology Clinic",
    template: "%s | Dentology Clinic",
  },
  description: `${CLINIC_CONFIG.name} at Arbab Plaza, Board Bazar, Peshawar — academic-led specialist care for Dental Implants in Peshawar, oral surgery, cosmetic dentistry, veneers, crowns, and restorative treatments. ${CLINIC_CONFIG.hours}.`,
  keywords: [
    "Dentist in Board Bazar, Peshawar",
    "Dental Implants Peshawar",
    "Arbab Plaza, Board",
    "Dentology Dental Clinic",
    "Best Dental Clinic in Peshawar",
    "Root Canal Treatment Peshawar",
    "Zirconium Crown Peshawar",
    "Teeth Whitening Board Bazar Peshawar",
    "Cosmetic Dentist Peshawar",
    "Oral Surgery Peshawar",
  ],
  authors: CLINIC_CONFIG.specialists.map((specialist) => ({
    name: specialist.fullName,
  })),
  creator: CLINIC_CONFIG.name,
  publisher: CLINIC_CONFIG.name,
  category: "Medical & Dental Clinic",
  icons: {
    icon: [
      { url: "/icon.png?v=2", sizes: "64x64", type: "image/png" },
      { url: "/favicon-32x32.png?v=2", sizes: "32x32", type: "image/png" },
    ],
    shortcut: "/favicon-32x32.png?v=2",
    apple: [
      { url: "/apple-icon.png?v=2", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    type: "website",
    locale: "en_PK",
    siteName: CLINIC_CONFIG.name,
    title: `${CLINIC_CONFIG.name} | Dentist in Board Bazar, Peshawar`,
    description: `${CLINIC_CONFIG.tagline} — Specialist dental care at ${CLINIC_CONFIG.address}.`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${CLINIC_CONFIG.name} | Dental Implants Peshawar`,
    description: `${CLINIC_CONFIG.tagline} at Arbab Plaza, Board Bazar, Peshawar.`,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
};

const dentistJsonLd = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  name: CLINIC_CONFIG.name,
  description:
    "Luxury academic-led dental clinic in Board Bazar, Peshawar (Arbab Plaza, Board) offering Dental Implants in Peshawar, oral surgery, cosmetic dentistry, and restorative care.",
  slogan: CLINIC_CONFIG.tagline,
  telephone: CLINIC_CONFIG.phoneInternational,
  priceRange: "PKR 3,000 - PKR 80,000+",
  currenciesAccepted: "PKR",
  medicalSpecialty: [
    "Dentistry",
    "Dental Implants",
    "Oral Surgery",
    "Cosmetic Dentistry",
    "Restorative Dentistry",
    "Endodontics",
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress: CLINIC_CONFIG.addressDetails.streetAddress,
    addressLocality: `${CLINIC_CONFIG.addressDetails.neighborhood}, ${CLINIC_CONFIG.addressDetails.city}`,
    addressRegion: CLINIC_CONFIG.addressDetails.region,
    postalCode: CLINIC_CONFIG.addressDetails.postalCode,
    addressCountry: CLINIC_CONFIG.addressDetails.country,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: CLINIC_CONFIG.maps.latitude,
    longitude: CLINIC_CONFIG.maps.longitude,
  },
  hasMap: CLINIC_CONFIG.maps.placeUrl,
  areaServed: [
    {
      "@type": "Place",
      name: "Board Bazar, Peshawar",
    },
    {
      "@type": "Place",
      name: "Arbab Plaza, Board",
    },
    {
      "@type": "City",
      name: "Peshawar",
    },
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [...CLINIC_CONFIG.openingHoursSpec.days],
      opens: CLINIC_CONFIG.openingHoursSpec.opens,
      closes: CLINIC_CONFIG.openingHoursSpec.closes,
    },
  ],
  sameAs: [
    CLINIC_CONFIG.instagramUrl,
    CLINIC_CONFIG.tiktokUrl,
    CLINIC_CONFIG.whatsappUrl,
  ],
  employee: CLINIC_CONFIG.specialists.map((specialist) => ({
    "@type": "Person",
    name: specialist.fullName,
    jobTitle: specialist.title,
    description: `${specialist.credentials} — ${specialist.focus}`,
  })),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Dental Treatments",
    itemListElement: CLINIC_CONFIG.treatments.map((treatment) => ({
      "@type": "Offer",
      name: treatment.name,
      category: treatment.category,
      description: treatment.shortDesc,
      priceSpecification: {
        "@type": "PriceSpecification",
        priceCurrency: "PKR",
        description: treatment.startingPrice,
      },
    })),
  },
};

const introSkipScript = `try{var s=window.sessionStorage.getItem("dentology_intro_seen");if(window.location.pathname!=="/"||s==="true"||s==="1"||window.matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.setAttribute("data-intro-skip","true");}}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakartaSans.variable} ${playfairDisplay.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-ink text-cream font-sans selection:bg-gold selection:text-ink">
        <script dangerouslySetInnerHTML={{ __html: introSkipScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(dentistJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <SmoothScroll>
          <BookingModalProvider>{children}</BookingModalProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
