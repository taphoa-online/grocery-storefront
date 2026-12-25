import { describe, expect, it } from "vitest"

import {
  toCartFailure,
  UNKNOWN_FAILURE,
} from "@/features/cart/lib/cart-failure"
import { ApiError, type FieldError } from "@/lib/api/api-error"

const failure = (status: number, code: string, errors: FieldError[] = []) =>
  toCartFailure(new ApiError({ status, code, traceId: "t", errors }))
const maxError = (max: unknown): FieldError => ({
  field: "quantity",
  reason: "MAX",
  params: { max },
})

describe("toCartFailure", () => {
  it.each([3, 0])("không đủ hàng → giữ max %i", (max) => {
    expect(failure(422, "CART_STOCK_INSUFFICIENT", [maxError(max)])).toEqual({
      code: "CART_STOCK_INSUFFICIENT",
      max,
      outcomeUnknown: false,
    })
  })

  it.each([
    ["thiếu errors", []],
    ["max không phải số", [maxError("3")]],
    ["lý do khác", [{ ...maxError(3), reason: "MIN" }]],
  ])("%s → max null", (_, errors) => {
    expect(failure(422, "CART_STOCK_INSUFFICIENT", errors).max).toBeNull()
  })

  it("max của mã lỗi khác không phải số hàng còn lại", () => {
    expect(failure(400, "VALIDATION_FAILED", [maxError(99)]).max).toBeNull()
  })

  it("mất mạng → chưa rõ kết quả", () => {
    expect(failure(0, "NETWORK_ERROR").outcomeUnknown).toBe(true)
  })

  it.each([[new Error("x")], [null], [undefined]])("%s → chưa rõ", (error) => {
    expect(toCartFailure(error)).toEqual(UNKNOWN_FAILURE)
  })
})
