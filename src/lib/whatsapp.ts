import { WHATSAPP_NUMBER } from "./products";

export type OrderDetails = {
  name: string;
  phone: string;
  address: string;
  items: { productName: string; quantity: number }[];
  notes?: string;
};

export function buildWhatsAppUrl(order: OrderDetails): string {
  const itemLines = order.items
    .map((item) => `• ${item.productName} × ${item.quantity}`)
    .join("\n");

  const message = [
    "Hello AF Products! I would like to place an order:",
    "",
    `Name: ${order.name}`,
    `Phone: ${order.phone}`,
    `Delivery Address: ${order.address}`,
    "",
    "Items:",
    itemLines,
    order.notes ? `\nNotes: ${order.notes}` : "",
    "",
    "Please confirm availability and pricing. Thank you!",
  ]
    .filter(Boolean)
    .join("\n");

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
