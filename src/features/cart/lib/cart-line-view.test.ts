import { describe, expect, it } from "vitest"

import { cartLineView } from "@/features/cart/lib/cart-line-view"
import type { CartItemStatus } from "@/features/cart/types"

const view = (
  status: CartItemStatus,
  price: number | null = 100,
  previousPrice: number | null = null
) => cartLineView({ status, price, previousPrice })

describe("cartLineView", () => {
  it.each([
    ["AVAILABLE", true, true, null],
    ["INSUFFICIENT_STOCK", true, true, "notEnough"],
    ["OUT_OF_STOCK", true, false, "outOfStock"],
    ["UNAVAILABLE", false, false, "unavailable"],
    ["TRANG_THAI_MOI" as CartItemStatus, false, false, "unavailable"],
  ] as const)("%s", (status, linked, editable, problem) => {
    expect(view(status)).toEqual({ linked, editable, problem, oldPrice: null })
  })

  it("giá đổi → có giá cũ", () => {
    expect(view("AVAILABLE", 120, 100).oldPrice).toBe(100)
    expect(view("OUT_OF_STOCK", 120, 0).oldPrice).toBe(0)
  })

  it("không có giá hiện tại → không hiện giá cũ", () => {
    expect(view("UNAVAILABLE", null, 100).oldPrice).toBeNull()
    expect(view("AVAILABLE", null, 100).oldPrice).toBeNull()
  })
})
