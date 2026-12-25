import type { PlaceFailure } from "@/features/checkout/types"
import { ApiError } from "@/lib/api/api-error"
import { isOutcomeUnknown } from "@/lib/api/problem"

/** Lỗi đặt hàng → lý do cho giao diện (bảng lỗi trong orders.md). */
export function toPlaceFailure(error: unknown): PlaceFailure {
  if (!(error instanceof ApiError) || isOutcomeUnknown(error)) return "unknown"
  switch (error.code) {
    case "VALIDATION_FAILED":
      return "invalid"
    case "ORDER_CART_EMPTY":
      return "cartEmpty"
    case "ORDER_CART_NOT_READY":
      return "cartNotReady"
    case "ORDER_QUOTE_CHANGED":
      return "quoteChanged"
    case "ORDER_PAYMENT_METHOD_UNAVAILABLE":
      return "methodUnavailable"
    case "ORDER_OPEN_LIMIT_REACHED":
      return "tooManyOrders"
    default:
      return "failed"
  }
}

const STALE_CHECKOUT: ReadonlySet<PlaceFailure> = new Set([
  "cartEmpty",
  "cartNotReady",
  "quoteChanged",
  "methodUnavailable",
])

/** Bảng giá khách đang xem đã cũ → tải lại trang thanh toán. */
export function needsFreshCheckout(failure: PlaceFailure): boolean {
  return STALE_CHECKOUT.has(failure)
}
