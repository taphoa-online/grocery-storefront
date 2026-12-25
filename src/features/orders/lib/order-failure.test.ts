import { expect, it } from "vitest"

import { toOrderFailure } from "@/features/orders/lib/order-failure"
import { ApiError } from "@/lib/api/api-error"

it.each([
  [404, "ORDER_NOT_FOUND", "notFound"],
  [409, "ORDER_CANNOT_CANCEL", "cannotCancel"],
  [400, "VALIDATION_FAILED", "invalid"],
  [0, "TIMEOUT", "failed"],
  [500, "INTERNAL_ERROR", "failed"],
  [409, "MA_MOI", "failed"],
])("%i %s → %s", (status, code, failure) => {
  expect(toOrderFailure(new ApiError({ status, code, traceId: null }))).toBe(
    failure
  )
})

it.each([[new Error("ORDER_NOT_FOUND")], [null], [undefined]])(
  "%s → failed",
  (error) => {
    expect(toOrderFailure(error)).toBe("failed")
  }
)
