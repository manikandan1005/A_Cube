import type { CategoryItem, ProductItem } from "@/types";

export const HERO_CONTENT = {
  badge: "Desserts",
  titlePrefix: "Homemade cake with",
  titleHighlight: "Delicious flavors",
  description:
    "Handcrafted daily with premium cocoa, fresh cream, and seasonal fruits. Celebrate every moment with signature cakes delivered fresh to your door.",
  ctaLabel: "Order Now",
  ctaHref: "#product",
  imageSrc: "/images/hero/hero-cake.png",
  imageAlt: "Handcrafted homemade dessert cake",
} as const;

export const PRODUCT_SECTION_CONTENT = {
  badge: "Freshly Baked",
  titlePrefix: "Our",
  titleHighlight: "Desserts",
  description:
    "Explore our signature selection of artisan cakes, rich chocolate drips, and classic red velvet creations.",
  currencySymbol: "$",
  orderButtonLabel: "Order Now",
} as const;

export const PRODUCTS_DATA: ProductItem[] = [
  {
    id: 1,
    name: "Tropical Fruit & Almond Cake",
    type: "Fruit",
    price: 699,
    image: "/images/cakes/cake-1.avif",
    badge: "Best Seller",
    description: "Delicious tropical fruit and almond delight.",
  },
  {
    id: 2,
    name: "Choco Ferrero Drip Cake",
    type: "Chocolate",
    price: 1649,
    image: "/images/cakes/cake-2.avif",
    badge: "Best Seller",
    description: "Rich chocolate cake with Ferrero Rocher topping.",
  },
  {
    id: 3,
    name: "Chocolicious Marble Cake",
    type: "Chocolate",
    price: 799,
    image: "/images/cakes/cake-3.avif",
    badge: "Best Seller",
    description: "Perfectly baked marble cake with rich chocolate taste.",
  },
  {
    id: 4,
    name: "Rosette Love Red Velvet Cake",
    type: "Velvet",
    price: 899,
    image: "/images/cakes/cake-4.jpg",
    badge: "Premium",
    description: "Classic red velvet cake decorated with rosettes.",
  },
  {
    id: 5,
    name: "Choco Vanilla Swirl Cake",
    type: "Vanilla",
    price: 749,
    image: "/images/cakes/cake-5.avif",
    badge: "Special",
    description: "Perfect combination of choco and vanilla flavours.",
  },
  {
    id: 6,
    name: "Classic Red Velvet Cream Cake",
    type: "Velvet",
    price: 949,
    image: "/images/cakes/cake-6.jpg",
    badge: "New",
    description: "Soft and creamy red velvet cake for every occasion.",
  },
  {
    id: 7,
    name: "Hearts-Aflutter Valentine Cake",
    type: "Velvet",
    price: 1299,
    image: "/images/cakes/cake-7.avif",
    badge: "Latest",
    description: "Special Valentine cake to celebrate love.",
  },
  {
    id: 8,
    name: "Hearty Red Velvet Cake",
    type: "Velvet",
    price: 949,
    image: "/images/cakes/cake-8.jpg",
    badge: "Premium",
    description: "Heart-shaped red velvet cake for special occasions.",
  },
  {
    id: 9,
    name: "Black & White Forest Ice Cake",
    type: "Chocolate",
    price: 1599,
    image: "/images/cakes/cake-9.avif",
    badge: "Premium",
    description: "Black & white forest cake designed for anniversaries.",
  },
  {
    id: 10,
    name: "Brownie Cake",
    type: "Brownie",
    price: 899,
    image: "/images/cakes/cake-10.png",
    badge: "Best Seller",
    description: "Fresh blueberry topping with soft vanilla sponge.",
  },
];

export const CATEGORIES_SECTION_CONTENT = {
  badge: "Browse Menu",
  titlePrefix: "Product",
  titleHighlight: "Categories",
  description:
    "Choose from ice cakes, donuts, artisanal ice cream, fudgy brownies, and cupcakes.",
  countLabel: "Products",
} as const;

export const CATEGORIES_DATA: CategoryItem[] = [
  {
    id: 1,
    name: "Ice Cake",
    count: 9,
    rowSpan: "row-span-1",
    bgColor: "bg-[#fde68a]",
    textColor: "text-[#92400e]",
    image: "/images/categories/catImg1.png",
  },
  {
    id: 2,
    name: "Donut",
    count: 13,
    rowSpan: "row-span-1",
    bgColor: "bg-[#fecaca]",
    textColor: "text-[#92400e]",
    image: "/images/categories/catImg2.png",
  },
  {
    id: 3,
    name: "Ice Cream",
    count: 27,
    rowSpan: "row-span-2",
    bgColor: "bg-[#6BCB77]",
    textColor: "text-[#1B4332]",
    image: "/images/categories/catImg3.png",
  },
  {
    id: 4,
    name: "Brownie",
    count: 14,
    rowSpan: "row-span-1",
    bgColor: "bg-[#FFB347]",
    textColor: "text-[#8B4000]",
    image: "/images/categories/catImg4.png",
  },
  {
    id: 5,
    name: "Cup Cake",
    count: 11,
    rowSpan: "row-span-1",
    bgColor: "bg-[#f1062d]",
    textColor: "text-white",
    image: "/images/categories/catImg5.png",
  },
];
