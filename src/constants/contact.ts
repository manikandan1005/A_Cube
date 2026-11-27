import type { ContactInfoItem } from "@/types";

export const CONTACT_SECTION_CONTENT = {
  badge: "Get In Touch",
  titlePrefix: "Visit",
  titleHighlight: "Our",
  titleSuffix: "Shop",
  description:
    "Stop by our bakery in T. Nagar, Chennai or send us an inquiry for custom celebration cakes.",
  ctaLabel: "Get Dessert",
  ctaHref: "/#product",
  formTitle: "Send an Inquiry",
  formNameLabel: "Full Name",
  formNamePlaceholder: "Enter your name",
  formProductLabel: "Product Name",
  formProductPlaceholder: "Select a cake",
  formCustomProductOption: "Custom Cake Order",
  formDateLabel: "Delivery / Event Date",
  formMessageLabel: "Cake Order or Message",
  formMessagePlaceholder: "Tell us about your flavor, size, or occasion...",
  formSubmitLabel: "Send via WhatsApp",
  formSuccessMessage:
    "Opening WhatsApp with your cake inquiry details!",
} as const;

export const CONTACT_INFO_ITEMS: ContactInfoItem[] = [
  {
    id: "address",
    icon: "mapPin",
    title: "Address",
    lines: ["123 A³ Bakery", "T. Nagar", "Chennai"],
  },
  {
    id: "contact",
    icon: "phone",
    title: "Contact",
    lines: [
      process.env.NEXT_PUBLIC_PHONE_NUMBER || "1234567890",
      "youemail@gmail.com",
    ],
  },
  {
    id: "hours",
    icon: "clock",
    title: "Hours",
    lines: ["Daily: 8:00AM - 9:00PM", "Weekend: 9:00AM - 2:00PM"],
  },
];
