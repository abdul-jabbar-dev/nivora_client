// Sending by hand: a wa.me link opens WhatsApp with the order written out; the customer presses send.
export function orderWhatsappLink(phone: string, order: any): string {
  let to = (phone || "").replace(/[^0-9]/g, "");
  if (to.startsWith("01")) to = "88" + to; // a local Bangladeshi number
  const buyer = [order.user?.firstName, order.user?.lastName].filter(Boolean).join(" ");
  const items = (order.items || []).map(
    (i: any) => `• ${i.product?.name || "Item"}: ${i.quantity} x ৳${i.price} = ৳${i.price * i.quantity}`,
  );
  const text = [
    `New order${order.id ? ` #${order.id.slice(0, 8).toUpperCase()}` : ""}`,
    `Time: ${new Date(order.createdAt || Date.now()).toLocaleString("en-GB", { timeZone: "Asia/Dhaka" })}`,
    buyer && `Buyer: ${buyer}`,
    `Phone: ${order.phoneNumber || "N/A"}`,
    `Address: ${[order.address, order.city, order.zip, order.landmark].filter(Boolean).join(", ")}`,
    ...items,
    `Total: ৳${order.total}`,
    `Payment: ${order.paymentMethod || "cod"}${order.trxId ? ` (TrxID: ${order.trxId})` : ""}`,
  ].filter(Boolean).join("\n");
  return `https://wa.me/${to}?text=${encodeURIComponent(text)}`;
}
