export const TREATMENT_CATEGORIES = [
  "Implants",
  "Surgery",
  "Cosmetics",
  "Restorative",
] as const;

export type TreatmentCategory = (typeof TREATMENT_CATEGORIES)[number];

export const TIME_SLOTS = [
  "5:00 PM",
  "5:30 PM",
  "6:00 PM",
  "6:30 PM",
  "7:00 PM",
  "7:30 PM",
  "8:00 PM",
] as const;

export type TimeSlot = (typeof TIME_SLOTS)[number];

export interface Specialist {
  id: string;
  title: string;
  name: string;
  fullName: string;
  credentials: string;
  focus: string;
  image: string;
}

export interface BeforeAfterCase {
  id: string;
  title: string;
  category: TreatmentCategory;
  caption: string;
  beforeImage: string;
  afterImage: string;
}

export interface Treatment {
  slug: string;
  name: string;
  category: TreatmentCategory;
  startingPrice: string;
  shortDesc: string;
}

export interface ClinicConfig {
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  images: {
    logo: string;
    hero: string;
    clinicSecondary: string;
  };
  maps: {
    shareUrl: string;
    placeUrl: string;
    embedUrl: string;
    plusCode: string;
    latitude: number;
    longitude: number;
  };
  address: string;
  addressDetails: {
    streetAddress: string;
    landmark: string;
    neighborhood: string;
    city: string;
    region: string;
    postalCode: string;
    country: string;
  };
  hours: string;
  openingHoursSpec: {
    days: readonly string[];
    opens: string;
    closes: string;
    closedDay: string;
  };
  phone: string;
  phoneInternational: string;
  whatsappUrl: string;
  instagram: string;
  instagramUrl: string;
  timeSlots: readonly TimeSlot[];
  categories: readonly TreatmentCategory[];
  specialists: readonly Specialist[];
  beforeAfterCases: readonly BeforeAfterCase[];
  treatments: readonly Treatment[];
}

export const CLINIC_CONFIG: ClinicConfig = {
  name: "Dentology Dental Clinic",
  shortName: "Dentology",
  tagline: "Implants | Surgery | Cosmetics | Restorative",
  description:
    "Academic-led luxury dental clinic in Board Bazar, Peshawar specializing in dental implants, oral surgery, cosmetic smile design, and restorative dentistry.",
  images: {
    logo: "/images/dentology-logo.png",
    hero: "/images/clinic-hero.webp",
    clinicSecondary: "/images/clinic 2.webp",
  },
  maps: {
    shareUrl: "https://maps.app.goo.gl/2aR6rAjr9g4ng8TE8",
    placeUrl:
      "https://www.google.com/maps/place/Dentology/@33.9980481,71.4667968,17z/data=!3m1!4b1!4m6!3m5!1s0x38d917b75ec84eeb:0x9219f367e0af72b6!8m2!3d33.9980481!4d71.4667968!16s%2Fg%2F11t0m3zj7c",
    embedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13231.14126537485!2d71.45649705746412!3d33.99804767083528!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38d917b75ec84eeb%3A0x9219f367e0af72b6!2sDentology!5e0!3m2!1sen!2s!4v1796720872132!5m2!1sen!2s",
    plusCode: "XFX8+6P Peshawar, Pakistan",
    latitude: 33.9980481,
    longitude: 71.4667968,
  },
  address:
    "Flat No. 6-B, Arbab Plaza, near Taroon Wedding Hall, Board, Peshawar",
  addressDetails: {
    streetAddress: "Flat No. 6-B, Arbab Plaza, near Taroon Wedding Hall",
    landmark: "Near Taroon Wedding Hall, Arbab Plaza",
    neighborhood: "Board Bazar",
    city: "Peshawar",
    region: "Khyber Pakhtunkhwa",
    postalCode: "25000",
    country: "PK",
  },
  hours: "Mon–Sat: 5:00 PM – 8:30 PM (Sunday Closed)",
  openingHoursSpec: {
    days: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ],
    opens: "17:00",
    closes: "20:30",
    closedDay: "Sunday",
  },
  phone: "0371-2362553",
  phoneInternational: "+923712362553",
  whatsappUrl: "https://wa.me/923712362553",
  instagram: "@dentologydc",
  instagramUrl: "https://instagram.com/dentologydc",
  timeSlots: TIME_SLOTS,
  categories: TREATMENT_CATEGORIES,
  specialists: [
    {
      id: "dr-sajid-hussain",
      title: "Assistant Professor",
      name: "Dr. Sajid Hussain",
      fullName: "Assistant Professor Dr. Sajid Hussain",
      credentials:
        "BDS, CHPE, MPhil Science of Dental Materials, PhD, C-Endo, C-Implantology",
      focus: "Dental Implants, Complex Root Canals & Restorative Dentistry",
      image: "/images/dr-sajid.webp",
    },
    {
      id: "dr-ali-hamad",
      title: "Assistant Professor",
      name: "Dr. Ali Hamad",
      fullName: "Assistant Professor Dr. Ali Hamad",
      credentials: "BDS, CHPE, MPhil Science of Dental Materials",
      focus: "Restorative Dentistry, Crowns & Dental Biomaterials",
      image: "/images/dr-ali.webp",
    },
    {
      id: "dr-usama-aurangzeb",
      title: "Assistant Professor",
      name: "Dr. Usama Aurangzeb",
      fullName: "Assistant Professor Dr. Usama Aurangzeb",
      credentials: "BDS, CHPE, MHPE",
      focus: "General & Cosmetic Dentistry, Oral Surgery & Patient Care",
      image: "/images/dr-usama.webp",
    },
  ],
  beforeAfterCases: [
    {
      id: "case-1",
      title: "Implant-Supported Restoration",
      category: "Implants",
      caption:
        "Multi-unit titanium implant abutments restored with natural, shade-matched fixed prosthetics for full chewing comfort.",
      beforeImage: "/images/case-1-before.webp",
      afterImage: "/images/case-1-after.webp",
    },
    {
      id: "case-2",
      title: "Anterior Zirconium Crowns",
      category: "Restorative",
      caption:
        "Metal-free anterior zirconium crowns sculpted for lifelike translucency, natural shade harmony, and lasting strength.",
      beforeImage: "/images/case-2-before.webp",
      afterImage: "/images/case-2-after.webp",
    },
    {
      id: "case-3",
      title: "Full-Arch Crown Rehabilitation",
      category: "Cosmetics",
      caption:
        "Comprehensive upper and lower arch rehabilitation guided by diagnostic cast modeling and precision ceramic crowns.",
      beforeImage: "/images/case-3-before.webp",
      afterImage: "/images/case-3-after.webp",
    },
  ],
  treatments: [
    {
      slug: "gic-filling",
      name: "GIC Filling",
      category: "Restorative",
      startingPrice: "From PKR 3,000",
      shortDesc:
        "Fluoride-releasing glass ionomer restoration designed to protect tooth structure and prevent recurrent decay.",
    },
    {
      slug: "composite-filling",
      name: "Composite Filling",
      category: "Restorative",
      startingPrice: "From PKR 4,000",
      shortDesc:
        "Tooth-colored aesthetic resin restoration seamlessly shade-matched for natural strength and appearance.",
    },
    {
      slug: "simple-extraction",
      name: "Simple Extraction",
      category: "Surgery",
      startingPrice: "From PKR 5,000",
      shortDesc:
        "Gentle, painless removal of non-restorable teeth under modern local anesthesia with sterile protocols.",
    },
    {
      slug: "pfm-crown",
      name: "PFM Crown",
      category: "Restorative",
      startingPrice: "From PKR 8,000",
      shortDesc:
        "Porcelain-fused-to-metal dental crown offering dependable durability and natural tooth contour.",
    },
    {
      slug: "scaling-and-polishing",
      name: "Scaling & Polishing",
      category: "Cosmetics",
      startingPrice: "From PKR 10,000",
      shortDesc:
        "Ultrasonic plaque and tartar removal followed by stain polishing for healthier gums and a brighter smile.",
    },
    {
      slug: "impacted-extraction",
      name: "Impacted Extraction",
      category: "Surgery",
      startingPrice: "From PKR 12,000",
      shortDesc:
        "Precision minor oral surgery for impacted wisdom teeth and complex roots with careful post-op recovery.",
    },
    {
      slug: "root-canal-treatment",
      name: "Root Canal Treatment",
      category: "Restorative",
      startingPrice: "From PKR 15,000",
      shortDesc:
        "Specialist endodontic therapy to eliminate infection, relieve pain, and preserve your natural tooth.",
    },
    {
      slug: "zirconium-crown",
      name: "Zirconium Crown",
      category: "Restorative",
      startingPrice: "From PKR 22,000",
      shortDesc:
        "Metal-free, high-strength translucent zirconia crown engineered for lifelike aesthetics and longevity.",
    },
    {
      slug: "teeth-bleaching",
      name: "Teeth Bleaching",
      category: "Cosmetics",
      startingPrice: "From PKR 25,000",
      shortDesc:
        "Clinically supervised in-office whitening treatment to safely lift deep stains by multiple shades.",
    },
    {
      slug: "dentures",
      name: "Dentures",
      category: "Restorative",
      startingPrice: "From PKR 80,000",
      shortDesc:
        "Custom-fitted complete or partial prosthetics crafted for comfortable chewing, speech, and facial support.",
    },
    {
      slug: "dental-implants",
      name: "Dental Implants",
      category: "Implants",
      startingPrice: "From PKR 80,000",
      shortDesc:
        "Biocompatible titanium root replacement by certified implantologists for permanent, lifelike teeth.",
    },
    {
      slug: "veneers",
      name: "Veneers",
      category: "Cosmetics",
      startingPrice: "Custom Assessment",
      shortDesc:
        "Ultra-thin bespoke porcelain shells tailored to transform smile symmetry, shade, and harmony.",
    },
  ],
} as const;
