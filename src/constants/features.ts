import type { FeatureItem } from "@/types";

export const SERVICE_SECTION_CONTENT = {
  badge: "Why Choose Us",
  titlePrefix: "Our",
  titleHighlight: "Premium",
  titleSuffix: "Service",
  description:
    "Every cake is crafted with premium ingredients, strict hygiene standards, and fast doorstep delivery so your celebrations never miss a beat.",
  centerImageSrc: "/images/cakes/serviceImg.avif",
  centerImageAlt: "A³ signature cake centerpiece",
} as const;

export const SERVICE_FEATURES: FeatureItem[] = [
  {
    id: "fresh-baked",
    icon: "cake",
    badge: "Daily",
    title: "Fresh Baked Daily",
    description:
      "Each cake is freshly handcrafted with care, using premium ingredients to ensure rich taste and perfect texture.",
  },
  {
    id: "express-delivery",
    icon: "truck",
    badge: "Fast",
    title: "Express Delivery",
    description:
      "Fast and reliable delivery to ensure your cakes reach you fresh and on time for every special occasion.",
  },
  {
    id: "online-store",
    icon: "clock",
    badge: "24/7",
    title: "24/7 Online Store",
    description:
      "Order your favorite cakes anytime, anywhere with our always-open online store for your convenience.",
  },
  {
    id: "satisfaction",
    icon: "heart",
    badge: "Custom",
    title: "Customer Satisfaction",
    description:
      "Personalized cake designs crafted to match your ideas, themes, and special moments perfectly.",
  },
  {
    id: "best-quality",
    icon: "shield",
    badge: "Quality",
    title: "First & Best Quality",
    description:
      "Strict quality checks ensure every cake meets the highest standards of taste, freshness, and hygiene.",
  },
  {
    id: "hygienic",
    icon: "shieldCheck",
    badge: "Trusted",
    title: "Safe & Hygienic",
    description:
      "Prepared in a clean and hygienic environment you can trust.",
  },
];
