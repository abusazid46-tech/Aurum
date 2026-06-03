import { showroomPhone } from "@/data/site";

export function buildWhatsAppUrl(message: string, phone = showroomPhone) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function productEnquiryMessage(productName: string, sku?: string) {
  return [
    "Hello, I want to enquire about this premium product.",
    "",
    `Product: ${productName}`,
    sku ? `SKU: ${sku}` : "",
    "",
    "Please share availability, dealer pricing and delivery timeline."
  ]
    .filter(Boolean)
    .join("\n");
}
