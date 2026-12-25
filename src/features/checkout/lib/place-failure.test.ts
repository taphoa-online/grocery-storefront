import { expect, it } from "vitest"

import {
  needsFreshCheckout,
  toPlaceFailure,
} from "@/features/checkout/lib/place-failure"
import { ApiError } from "@/lib/api/api-error"

it.each([
  [400, "VALIDATION_FAILED", "invalid", false],
  [422, "ORDER_CART_EMPTY", "cartEmpty", true],
  [409, "ORDER_CART_NOT_READY", "cartNotReady", true],
  [409, "ORDER_QUOTE_CHANGED", "quoteChanged", true],
  [422, "ORDER_PAYMENT_METHOD_UNAVAILABLE", "methodUnavailable", true],
  [422, "ORDER_OPEN_LIMIT_REACHED", "tooManyOrders", false],
  [409, "ORDER_IDEMPOTENCY_CONFLICT", "failed", false],
  [400, "MALFORMED_REQUEST", "failed", false],
  [0, "TIMEOUT", "unknown", false],
  [0, "NETWORK_ERROR", "unknown", false],
  [500, "INTERNAL_ERROR", "unknown", false],
  [502, "UNEXPECTED_RESPONSE", "unknown", false],
])("%i %s → %s, tải lại: %s", (status, code, failure, fresh) => {
  const actual = toPlaceFailure(new ApiError({ status, code, traceId: null }))
  expect(actual).toBe(failure)
  expect(needsFreshCheckout(actual)).toBe(fresh)
})

it.each([[new Error("x")], [null], [undefined]])("%s → unknown", (error) => {
  expect(toPlaceFailure(error)).toBe("unknown")
})
