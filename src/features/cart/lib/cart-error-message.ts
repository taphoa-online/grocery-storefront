import { STALE_PAGE } from "@/features/cart/lib/cart-failure"
import type { CartFailure } from "@/features/cart/types"
import type { Messages } from "@/locales"

export type CartAction = "add" | "update" | "remove"

/** Lỗi → câu cho khách. Rẽ nhánh theo `code`; mã lạ dùng câu chung của thao tác. */
export function cartErrorMessage(
  { code, max, outcomeUnknown }: CartFailure,
  action: CartAction,
  messages: Messages["cart"]["error"]
): string {
  if (outcomeUnknown) return messages.unknown[action]
  switch (code) {
    case "CART_STOCK_INSUFFICIENT":
      if (max === null) return messages.notEnough
      if (max <= 0) return messages.outOfStock
      return action === "add"
        ? messages.onlyLeftWithCart(max)
        : messages.onlyLeft(max)
    case "CART_ITEM_LIMIT_REACHED":
      return messages.tooManyItems
    case "CART_QUANTITY_LIMIT_REACHED":
      return messages.tooManyOfItem
    case "PRODUCT_NOT_FOUND":
      return messages.unavailable
    case "CART_ITEM_NOT_FOUND":
      return messages.notInCart
    case STALE_PAGE:
      return messages.stalePage
    default:
      return messages.failed[action]
  }
}
