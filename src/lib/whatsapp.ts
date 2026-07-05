import { formatPrice, WHATSAPP_NUMBER } from "./products";

export type OrderDetails = {
  name: string;
  phone: string;
  address: string;
  items: { productName: string; quantity: number; price: number }[];
  notes?: string;
};

export function buildWhatsAppUrl(order: OrderDetails): string {
  let total = 0;

  const itemLines = order.items
    .map((item) => {
      total += item.price * item.quantity;
      return `• ${item.productName} × ${item.quantity} @ ${formatPrice(item.price)} = ${formatPrice(item.price * item.quantity)}`;
    })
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
    `\nTotal: ${formatPrice(total)}`,
    order.notes ? `\nNotes: ${order.notes}` : "",
    "",
    "Please confirm availability. Thank you!",
  ]
    .filter(Boolean)
    .join("\n");

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
