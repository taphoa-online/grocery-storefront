import type { Cart, CartItem } from "@/features/cart/types"

/** Giỏ mẫu cho test: mỗi tham số là một món, thiếu trường nào thì lấy giá trị mặc định. */
export function cartOf(...items: Partial<CartItem>[]): Cart {
  const full = items.map((item) => ({
    slug: "bia",
    name: "Bia",
    unit: "lon",
    imageUrl: null,
    quantity: 1,
    status: "AVAILABLE" as const,
    price: 100,
    previousPrice: null,
    lineTotal: 100,
    ...item,
  }))
  return {
    items: full,
    itemCount: full.length,
    totalQuantity: full.reduce((sum, item) => sum + item.quantity, 0),
    subtotal: full.reduce((sum, item) => sum + (item.lineTotal ?? 0), 0),
    readyToCheckout:
      full.length > 0 && full.every((item) => item.status === "AVAILABLE"),
    expiresAt: "2027-01-23T08:00:00Z",
  }
}
