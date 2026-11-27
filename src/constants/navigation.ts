import type { NavItem } from "@/types";

export const NAV_ITEMS: NavItem[] = [
  { name: "Products", href: "/#product" },
  { name: "Categories", href: "/#categories" },
  { name: "About", href: "/#about" },
  { name: "Service", href: "/#service" },
  { name: "Contact", href: "/#contact" },
];

export const NAV_CTA = {
  label: "Login",
  href: "/login",
  openMenuAria: "Open navigation menu",
  closeMenuAria: "Close navigation menu",
} as const;
