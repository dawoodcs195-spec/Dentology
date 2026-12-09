import type { StaticImageData } from "next/image";
import case1AfterImage from "@/public/images/case-1-after.webp";
import case1BeforeImage from "@/public/images/case-1-before.webp";
import case2AfterImage from "@/public/images/case-2-after.webp";
import case2BeforeImage from "@/public/images/case-2-before.webp";
import case3AfterImage from "@/public/images/case-3-after.webp";
import case3BeforeImage from "@/public/images/case-3-before.webp";
import case4AfterImage from "@/public/images/case-4-after.webp";
import case4BeforeImage from "@/public/images/case-4-before.webp";
import case5AfterImage from "@/public/images/case-5-after.webp";
import case5BeforeImage from "@/public/images/case-5-before.webp";
import case6AfterImage from "@/public/images/case-6-after.webp";
import case6BeforeImage from "@/public/images/case-6-before.webp";
import case7AfterImage from "@/public/images/case-7-after.webp";
import case7BeforeImage from "@/public/images/case-7-before.webp";
import case8SingleImage from "@/public/images/case-8.webp";
import clinicSecondaryImage from "@/public/images/clinic 2.webp";
import clinicHeroImage from "@/public/images/clinic-hero.jpeg";
import dentologyLogoImage from "@/public/images/dentology-logo.png";
import drAliImage from "@/public/images/dr-ali.webp";
import drSajidImage from "@/public/images/dr-sajid.webp";
import drUsamaImage from "@/public/images/dr-usama.webp";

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
  image: StaticImageData | string;
}

export interface BeforeAfterCase {
  id: string;
  title: string;
  category: TreatmentCategory;
  caption: string;
  beforeImage?: StaticImageData | string;
  afterImage?: StaticImageData | string;
  singleImage?: StaticImageData | string;
}

export interface Treatment {
  slug: string;
  name: string;
  category: TreatmentCategory;
  startingPrice: string;
  shortDesc: string;
  imagePath: string;
}

export interface PatientReview {
  id: string;
  authorName: string;
  initials: string;
  treatmentLabel: string;
  rating: number;
  relativeTime: string;
  text: string;
}

export interface ClinicConfig {
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  images: {
    logo: StaticImageData | string;
    hero: StaticImageData | string;
    clinicSecondary: StaticImageData | string;
  };
  maps: {
    shareUrl: string;
    placeUrl: string;
    googleReviewsUrl?: string;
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
  email: string;
  instagram: string;
  instagramUrl: string;
  tiktokUrl: string;
  timeSlots: readonly TimeSlot[];
  categories: readonly TreatmentCategory[];
  specialists: readonly Specialist[];
  beforeAfterCases: readonly BeforeAfterCase[];
  treatments: readonly Treatment[];
  rating: number;
  totalReviews: number | null;
  fallbackReviews: readonly PatientReview[];
  developerCredit: {
    label: string;
    name: string;
    url: string;
  };
}

export const CLINIC_CONFIG: ClinicConfig = {
  name: "Dentology Dental Clinic",
  shortName: "Dentology",
  tagline: "Implants | Surgery | Cosmetics | Restorative",
  description:
    "Academic-led luxury dental clinic in Board Bazar, Peshawar specializing in dental implants, oral surgery, cosmetic smile design, and restorative dentistry.",
  images: {
    logo: dentologyLogoImage,
    hero: clinicHeroImage,
    clinicSecondary: clinicSecondaryImage,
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
  phone: "0320-9195945",
  phoneInternational: "+923209195945",
  whatsappUrl: "https://wa.me/923209195945",
  // Demo Gmail — replace with clinic's dedicated Gmail before final launch
  email: "dentology.peshawar@gmail.com",
  instagram: "@dentologydc",
  instagramUrl: "https://instagram.com/dentologydc",
  tiktokUrl: "https://www.tiktok.com/@dentologydc?lang=en",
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
      image: drSajidImage,
    },
    {
      id: "dr-ali-hamad",
      title: "Assistant Professor",
      name: "Dr. Ali Hamad",
      fullName: "Assistant Professor Dr. Ali Hamad",
      credentials: "BDS, CHPE, MPhil Science of Dental Materials",
      focus: "Restorative Dentistry, Crowns & Dental Biomaterials",
      image: drAliImage,
    },
    {
      id: "dr-usama-aurangzeb",
      title: "Assistant Professor",
      name: "Dr. Usama Aurangzeb",
      fullName: "Assistant Professor Dr. Usama Aurangzeb",
      credentials: "BDS, CHPE, MHPE",
      focus: "General & Cosmetic Dentistry, Oral Surgery & Patient Care",
      image: drUsamaImage,
    },
  ],
  beforeAfterCases: [
    {
      id: "case-1",
      title: "Implant-Supported Restoration",
      category: "Implants",
      caption:
        "Multi-unit titanium implant abutments restored with natural, shade-matched fixed prosthetics.",
      beforeImage: case1BeforeImage,
      afterImage: case1AfterImage,
    },
    {
      id: "case-2",
      title: "Anterior Zirconium Crowns",
      category: "Restorative",
      caption:
        "Metal-free anterior crowns sculpted for lifelike translucency, contour, and natural symmetry.",
      beforeImage: case2BeforeImage,
      afterImage: case2AfterImage,
    },
    {
      id: "case-3",
      title: "Full-Arch Crown Rehabilitation",
      category: "Cosmetics",
      caption:
        "Upper and lower arch reconstruction guided by diagnostic cast modeling and precision crowns.",
      beforeImage: case3BeforeImage,
      afterImage: case3AfterImage,
    },
    {
      id: "case-4",
      title: "Fixed Ceramic Bridge",
      category: "Restorative",
      caption:
        "Missing upper premolar seamlessly replaced with a shade-matched multi-unit ceramic bridge.",
      beforeImage: case4BeforeImage,
      afterImage: case4AfterImage,
    },
    {
      id: "case-5",
      title: "Implant & Smile Makeover",
      category: "Implants",
      caption:
        "Lower multi-unit dental implants paired with a bright, natural full-arch ceramic smile makeover.",
      beforeImage: case5BeforeImage,
      afterImage: case5AfterImage,
    },
    {
      id: "case-6",
      title: "Upper Anterior Crown Makeover",
      category: "Restorative",
      caption:
        "Worn upper front teeth restored with custom high-strength crowns for balanced bite and aesthetics.",
      beforeImage: case6BeforeImage,
      afterImage: case6AfterImage,
    },
    {
      id: "case-7",
      title: "Peg Lateral Composite Bonding",
      category: "Cosmetics",
      caption:
        "Bilateral undersized lateral incisors reshaped seamlessly with tooth-colored aesthetic bonding.",
      beforeImage: case7BeforeImage,
      afterImage: case7AfterImage,
    },
    {
      id: "case-8",
      title: "Custom Gold Tooth Inlay",
      category: "Cosmetics",
      caption:
        "Precision-fitted mirror-polished gold inlay crafted for distinctive artistry and lasting durability.",
      singleImage: case8SingleImage,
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
      imagePath: "/images/treatments/gic-filling.webp",
    },
    {
      slug: "composite-filling",
      name: "Composite Filling",
      category: "Restorative",
      startingPrice: "From PKR 4,000",
      shortDesc:
        "Tooth-colored aesthetic resin restoration seamlessly shade-matched for natural strength and appearance.",
      imagePath: "/images/treatments/composite-filling.webp",
    },
    {
      slug: "simple-extraction",
      name: "Simple Extraction",
      category: "Surgery",
      startingPrice: "From PKR 5,000",
      shortDesc:
        "Gentle, painless removal of non-restorable teeth under modern local anesthesia with sterile protocols.",
      imagePath: "/images/treatments/simple-extraction.webp",
    },
    {
      slug: "pfm-crown",
      name: "PFM Crown",
      category: "Restorative",
      startingPrice: "From PKR 8,000",
      shortDesc:
        "Porcelain-fused-to-metal dental crown offering dependable durability and natural tooth contour.",
      imagePath: "/images/treatments/pfm-crown.webp",
    },
    {
      slug: "scaling-and-polishing",
      name: "Scaling & Polishing",
      category: "Cosmetics",
      startingPrice: "From PKR 10,000",
      shortDesc:
        "Ultrasonic plaque and tartar removal followed by stain polishing for healthier gums and a brighter smile.",
      imagePath: "/images/treatments/scaling-polishing.webp",
    },
    {
      slug: "impacted-extraction",
      name: "Impacted Extraction",
      category: "Surgery",
      startingPrice: "From PKR 12,000",
      shortDesc:
        "Precision minor oral surgery for impacted wisdom teeth and complex roots with careful post-op recovery.",
      imagePath: "/images/treatments/impacted-extraction.webp",
    },
    {
      slug: "root-canal-treatment",
      name: "Root Canal Treatment",
      category: "Restorative",
      startingPrice: "From PKR 15,000",
      shortDesc:
        "Specialist endodontic therapy to eliminate infection, relieve pain, and preserve your natural tooth.",
      imagePath: "/images/treatments/root-canal.webp",
    },
    {
      slug: "zirconium-crown",
      name: "Zirconium Crown",
      category: "Restorative",
      startingPrice: "From PKR 22,000",
      shortDesc:
        "Metal-free, high-strength translucent zirconia crown engineered for lifelike aesthetics and longevity.",
      imagePath: "/images/treatments/zirconium-crown.webp",
    },
    {
      slug: "teeth-bleaching",
      name: "Teeth Bleaching",
      category: "Cosmetics",
      startingPrice: "From PKR 25,000",
      shortDesc:
        "Clinically supervised in-office whitening treatment to safely lift deep stains by multiple shades.",
      imagePath: "/images/treatments/teeth-bleaching.webp",
    },
    {
      slug: "dentures",
      name: "Dentures",
      category: "Restorative",
      startingPrice: "From PKR 80,000",
      shortDesc:
        "Custom-fitted complete or partial prosthetics crafted for comfortable chewing, speech, and facial support.",
      imagePath: "/images/treatments/dentures.webp",
    },
    {
      slug: "dental-implants",
      name: "Dental Implants",
      category: "Implants",
      startingPrice: "From PKR 80,000",
      shortDesc:
        "Biocompatible titanium root replacement by certified implantologists for permanent, lifelike teeth.",
      imagePath: "/images/treatments/dental-implants.webp",
    },
    {
      slug: "veneers",
      name: "Veneers",
      category: "Cosmetics",
      startingPrice: "Custom Assessment",
      shortDesc:
        "Ultra-thin bespoke porcelain shells tailored to transform smile symmetry, shade, and harmony.",
      imagePath: "/images/treatments/veneers.webp",
    },
  ],
  rating: 5.0,
  totalReviews: null,
  fallbackReviews: [
    {
      id: "review-hamza-afridi",
      authorName: "Hamza Afridi",
      initials: "HA",
      treatmentLabel: "Dental Implants",
      rating: 5,
      relativeTime: "2 weeks ago",
      text: "Had my dental implant done by Dr. Sajid Hussain and the entire procedure was completely painless. He explained every step clearly and the sterilization standards are truly hospital-grade.",
    },
    {
      id: "review-sanaullah-khan",
      authorName: "Sanaullah Khan",
      initials: "SK",
      treatmentLabel: "Zirconium Crown",
      rating: 5,
      relativeTime: "1 month ago",
      text: "Got my anterior zirconium crowns from Dr. Ali Hamad. The shade match looks completely natural—nobody can even tell they are crowns. Easily the most transparent dental clinic in Board Bazar.",
    },
    {
      id: "review-ayesha-rehman",
      authorName: "Ayesha Rehman",
      initials: "AR",
      treatmentLabel: "Root Canal Treatment",
      rating: 5,
      relativeTime: "1 month ago",
      text: "I used to be nervous about root canals, but Dr. Sajid made my treatment completely calm and pain-free. Being able to book an evening slot after work made the whole visit effortless.",
    },
    {
      id: "review-bilal-yousafzai",
      authorName: "Bilal Yousafzai",
      initials: "BY",
      treatmentLabel: "Wisdom Tooth Surgery",
      rating: 5,
      relativeTime: "2 months ago",
      text: "Dr. Usama Aurangzeb handled my impacted wisdom tooth removal smoothly with minimal swelling afterward. Courteous staff, spotless instruments, and clear fee guidance right from the start.",
    },
    {
      id: "review-maham-khattak",
      authorName: "Maham Khattak",
      initials: "MK",
      treatmentLabel: "Cosmetic & Restorative Care",
      rating: 5,
      relativeTime: "2 months ago",
      text: "Visited for scaling, polishing, and tooth-colored fillings with Dr. Usama. Every doctor here is a university Assistant Professor and you immediately notice the difference in precision.",
    },
    {
      id: "review-tariq-mahmood",
      authorName: "Tariq Mahmood",
      initials: "TM",
      treatmentLabel: "Crown Rehabilitation",
      rating: 5,
      relativeTime: "3 months ago",
      text: "Brought my father to Dr. Ali Hamad for zirconium crowns and restorative care. Clean clinic in Arbab Plaza, punctual 5:00 PM evening slots, and genuinely honest specialist advice.",
    },
  ],
  developerCredit: {
    label: "Crafted by",
    name: "Muhammad Dawood",
    url: "https://www.linkedin.com/in/muhammad-dawood-cs/",
  },
} as const;
