import { WHATSAPP_CONFIG } from "@/constants/common";

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export function buildWhatsAppUrl(message: string): string {
  const digits = WHATSAPP_CONFIG.rawPhone.replace(/\D/g, "");
  const fullNumber =
    digits.length === 10
      ? `${WHATSAPP_CONFIG.countryCode}${digits}`
      : digits;
  return `https://wa.me/${fullNumber}?text=${encodeURIComponent(message)}`;
}
