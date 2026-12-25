import { describe, expect, it } from "vitest"

import {
  freeShippingGap,
  toReadyCheckout,
} from "@/features/checkout/lib/ready-checkout"
import { BLOCKED, checkoutOf } from "@/test/checkout"

describe("toReadyCheckout", () => {
  it("đặt được, kể cả miễn phí giao", () => {
    expect(toReadyCheckout(checkoutOf())).toEqual(checkoutOf())
    expect(toReadyCheckout(checkoutOf({ shippingFee: 0 }))).not.toBeNull()
  })

  it.each([
    [BLOCKED],
    [{ readyToCheckout: false }],
    [{ quoteId: null }],
    [{ shippingFee: null }],
    [{ grandTotal: null }],
  ])("%j → null", (partial) => {
    expect(toReadyCheckout(checkoutOf(partial))).toBeNull()
  })
})

describe("freeShippingGap", () => {
  it.each([
    [240, 20, 300, 60],
    [299, 20, 300, 1],
    [300, 20, 300, null],
    [400, 0, 300, null],
    [100, 0, 300, null],
    [100, 20, null, null],
    [100, null, 300, null],
  ])(
    "tiền hàng %j, phí %j, mức %j → %j",
    (subtotal, shippingFee, freeShippingFrom, gap) => {
      expect(freeShippingGap({ subtotal, shippingFee, freeShippingFrom })).toBe(
        gap
      )
    }
  )
})
