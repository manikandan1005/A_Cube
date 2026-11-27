import type { AboutHighlight } from "@/types";

export const ABOUT_SECTION_CONTENT = {
  badge: "Sweet Beginnings",
  titlePrefix: "Our",
  titleHighlight: "Delicious",
  titleSuffix: "Story",
  paragraphs: [
    "We are passionate about creating handcrafted cakes that add sweetness to every celebration. What started as a love for baking has grown into a commitment to deliver cakes that combine great taste, premium quality, and beautiful designs.",
    "Using carefully selected ingredients, we ensure every cake is fresh, flavorful, and made with attention to detail. From classic recipes to custom-designed cakes, we work to match your ideas and make each occasion truly special.",
    "With a 24/7 online store and express delivery, ordering your favorite cake is simple and convenient. Customer satisfaction is our priority, and we strive to provide reliable service and cakes you can trust.",
  ],
  highlights: [
    { id: "fresh", icon: "cake", label: "Fresh Daily" },
    { id: "crafted", icon: "heart", label: "Handcrafted" },
    { id: "award", icon: "star", label: "Award Winning" },
  ] as AboutHighlight[],
  galleryImages: [
    {
      id: "abt-1",
      src: "/images/cakes/abt1.avif",
      alt: "Handcrafted celebration cake",
      rotationClass: "-rotate-3",
    },
    {
      id: "abt-2",
      src: "/images/cakes/abt2.avif",
      alt: "Freshly frosted layer cake",
      rotationClass: "rotate-3",
    },
    {
      id: "abt-3",
      src: "/images/cakes/abt3.avif",
      alt: "Artisan dessert preparation",
      rotationClass: "rotate-3",
    },
    {
      id: "abt-4",
      src: "/images/cakes/cake-1.avif",
      alt: "Signature fruit almond cake",
      rotationClass: "-rotate-3",
    },
  ],
} as const;
