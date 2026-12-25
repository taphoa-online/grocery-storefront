import { describe, expect, it } from "vitest"

import {
  cartErrorMessage,
  type CartAction,
} from "@/features/cart/lib/cart-error-message"
import {
  INVALID_INPUT_FAILURE,
  STALE_PAGE_FAILURE,
  UNKNOWN_FAILURE,
} from "@/features/cart/lib/cart-failure"
import type { CartFailure } from "@/features/cart/types"
import { t } from "@/locales"

const m = t.cart.error
const message = (failure: Partial<CartFailure>, action: CartAction = "add") =>
  cartErrorMessage(
    { code: "X", max: null, outcomeUnknown: false, ...failure },
    action,
    m
  )

describe("cartErrorMessage", () => {
  it.each([
    [3, "add", m.onlyLeftWithCart(3)],
    [3, "update", m.onlyLeft(3)],
    [0, "add", m.outOfStock],
    [0, "update", m.outOfStock],
    [null, "add", m.notEnough],
  ] as const)("không đủ hàng, max %j, %s", (max, action, expected) => {
    expect(message({ code: "CART_STOCK_INSUFFICIENT", max }, action)).toBe(
      expected
    )
  })

  it.each([
    ["CART_ITEM_LIMIT_REACHED", m.tooManyItems],
    ["CART_QUANTITY_LIMIT_REACHED", m.tooManyOfItem],
    ["PRODUCT_NOT_FOUND", m.unavailable],
    ["CART_ITEM_NOT_FOUND", m.notInCart],
  ])("%s", (code, expected) => {
    expect(message({ code })).toBe(expected)
  })

  it.each(["add", "update", "remove"] as const)(
    "%s: các câu chung",
    (action) => {
      expect(cartErrorMessage(UNKNOWN_FAILURE, action, m)).toBe(
        m.unknown[action]
      )
      expect(cartErrorMessage(INVALID_INPUT_FAILURE, action, m)).toBe(
        m.failed[action]
      )
      expect(cartErrorMessage(STALE_PAGE_FAILURE, action, m)).toBe(m.stalePage)
      expect(message({ code: "MÃ_MỚI" }, action)).toBe(m.failed[action])
    }
  )
})
