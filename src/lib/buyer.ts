// Who an order is for: the name typed in the order form, or the account's.
export function buyerName(order: any) {
  return order?.customerName || [order?.user?.firstName, order?.user?.lastName].filter(Boolean).join(" ") || "Guest";
}
