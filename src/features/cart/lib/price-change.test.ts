import { expect, it } from "vitest"

import { findPriceChange } from "@/features/cart/lib/price-change"
import { cartOf } from "@/test/cart"

it.each([
  ["giá đổi", 120, 100, 120],
  ["giá giảm về 0", 0, 100, 0],
  ["giá giữ nguyên", 100, 100, null],
  ["không còn giá", null, 100, null],
])("%s", (_, price, shown, expected) => {
  expect(findPriceChange(cartOf({ slug: "bia", price }), "bia", shown)).toBe(
    expected
  )
})

it("món không có trong giỏ → null", () => {
  expect(findPriceChange(cartOf({ slug: "bia" }), "sua", 1)).toBeNull()
  expect(findPriceChange(cartOf(), "bia", 1)).toBeNull()
})
