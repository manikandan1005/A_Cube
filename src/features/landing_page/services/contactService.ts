import { buildWhatsAppUrl } from "@/lib/utils";
import type { ContactInquiryPayload } from "../types";

export function createInquiryWhatsAppUrl(
  payload: ContactInquiryPayload
): string {
  const lines = [
    "Hello A³! New Cake Order / Inquiry:",
    `Name: ${payload.name}`,
    `Product Name: ${payload.productName}`,
    `Date: ${payload.date}`,
    `Message: ${payload.message}`,
  ];
  return buildWhatsAppUrl(lines.join("\n"));
}
