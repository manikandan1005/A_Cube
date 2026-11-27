export const BRAND_INFO = {
  base: "A",
  exponent: "3",
  displayName: "A³",
  logoSrc: "/logos/a-cube-logo.png",
  logoAlt: "A³ Logo",
  tagline: "Handcrafted Cakes & Artisanal Desserts",
  description:
    "We are passionate about creating handcrafted cakes that add sweetness to every celebration. What started as a love for baking has grown into a commitment to deliver cakes that combine great taste, premium quality, and beautiful designs.",
  hoursBanner: "Open Daily: 8:00AM - 9:00PM",
  copyright: "Designed & Developed by Mani",
} as const;

export const SITE_METADATA = {
  title: "A³ | Handcrafted Cakes & Desserts",
  description:
    "Freshly handcrafted cakes, brownies, donuts, ice cakes, and cupcakes delivered to your doorstep.",
} as const;

export const API_CONFIG = {
  baseUrl: process.env.NEXT_PUBLIC_API_URL || "http://localhost:5173",
} as const;

export const FOOTER_CONTACT = {
  phone: process.env.NEXT_PUBLIC_PHONE_NUMBER || "1234567890",
  email: "youemail@gmail.com",
  address: "123 A³ Bakery, T. Nagar, Chennai",
} as const;

export const SOCIAL_LINKS = {
  insta: process.env.NEXT_PUBLIC_INSTA_URL || "/contact",
  fbid: process.env.NEXT_PUBLIC_FB_ID || "/contact",
  youtube: process.env.NEXT_PUBLIC_YOUTUBE_URL || "/contact",
} as const;

export const WHATSAPP_CONFIG = {
  rawPhone: process.env.NEXT_PUBLIC_PHONE_NUMBER || "63829 86055",
  countryCode: "91",
  defaultMessage: "Hello A³! I would like to order a cake.",
  ariaLabel: "Chat with A³ on WhatsApp",
  label: "WhatsApp",
} as const;

export const FOOTER_LINKS = [
  { label: "Privacy", href: "/privacy-policy" },
  { label: "About", href: "/about" },
  { label: "Features", href: "/features" },
  { label: "Contact", href: "/contact" },
] as const;

export const SOCIAL_LABELS = {
  instagram: "Instagram",
  facebook: "Facebook",
  youtube: "YouTube",
  github: "GitHub",
  mail: "Email",
  linkedin: "LinkedIn",
} as const;

export const NOT_FOUND_CONTENT = {
  badge: "404",
  title: "Sweet Page Not Found",
  description:
    "The dessert page you are looking for could not be found. Explore our freshly baked collection instead.",
  ctaLabel: "Back to Home",
  ctaHref: "/",
} as const;
