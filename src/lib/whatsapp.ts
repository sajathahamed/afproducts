import { formatPrice, formatWeight, WHATSAPP_NUMBER } from "./products";

export type OrderDetails = {
  name: string;
  phone: string;
  address: string;
  items: {
    productName: string;
    quantity: number;
    price: number;
    weightGrams?: number;
  }[];
  notes?: string;
  university?: string;
  studentEmail?: string;
  studentId?: string;
  discountPercent?: number;
  discountAmount?: number;
  subtotal?: number;
};

export function buildWhatsAppUrl(order: OrderDetails): string {
  let itemsTotal = 0;

  const itemLines = order.items
    .map((item) => {
      itemsTotal += item.price * item.quantity;
      const weight =
        typeof item.weightGrams === "number"
          ? ` (${formatWeight(item.weightGrams)})`
          : "";
      return `• ${item.productName}${weight} × ${item.quantity} @ ${formatPrice(item.price)} = ${formatPrice(item.price * item.quantity)}`;
    })
    .join("\n");

  const hasDiscount =
    typeof order.discountPercent === "number" &&
    order.discountPercent > 0 &&
    typeof order.discountAmount === "number";

  const subtotal = order.subtotal ?? itemsTotal;
  const finalTotal = hasDiscount
    ? Math.max(0, subtotal - (order.discountAmount ?? 0))
    : itemsTotal;

  const studentLines: string[] = [];
  if (order.university) {
    studentLines.push(`University: ${order.university}`);
  }
  if (order.studentEmail) {
    studentLines.push(`Student email: ${order.studentEmail}`);
  }
  if (order.studentId) {
    studentLines.push(`Student ID: ${order.studentId}`);
  }

  const discountLines: string[] = [];
  if (hasDiscount) {
    const luckNote = order.discountPercent === 30 ? " (LUCKY 30%!)" : "";
    discountLines.push(`Subtotal: ${formatPrice(subtotal)}`);
    discountLines.push(
      `Student discount: ${order.discountPercent}%${luckNote} (−${formatPrice(order.discountAmount!)})`,
    );
    discountLines.push(`Total: ${formatPrice(finalTotal)}`);
  } else {
    discountLines.push(`Total: ${formatPrice(finalTotal)}`);
  }

  const message = [
    "Hello AF Products! I would like to place an order:",
    "",
    `Name: ${order.name}`,
    `Phone: ${order.phone}`,
    `Delivery Address: ${order.address}`,
    ...(studentLines.length > 0 ? ["", ...studentLines] : []),
    "",
    "Items:",
    itemLines,
    "",
    ...discountLines,
    order.notes ? `\nNotes: ${order.notes}` : "",
    "",
    "Please confirm availability. Thank you!",
  ]
    .filter(Boolean)
    .join("\n");

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
