import { describe, expect, it } from "vitest"

import {
  cartCookieName,
  cartCookieOptions,
  parseCartToken,
} from "@/features/cart/lib/cart-cookie"

describe("parseCartToken", () => {
  it.each(["a".repeat(43), `A9_-${"b".repeat(39)}`])("%s → hợp lệ", (token) => {
    expect(parseCartToken(token)).toBe(token)
  })

  it.each([
    [null],
    [undefined],
    [""],
    ["a".repeat(42)],
    ["a".repeat(44)],
    [`${"a".repeat(42)}=`],
    [`${"a".repeat(42)}\n`],
    [`${"a".repeat(43)}\n`],
  ])("%j → null", (raw) => {
    expect(parseCartToken(raw)).toBeNull()
  })
})

it("cartCookieName: `__Host-` chỉ đi với Secure", () => {
  expect(cartCookieName(true)).toBe("__Host-cart")
  expect(cartCookieName(false)).not.toMatch(/^__/)
})

describe("cartCookieOptions", () => {
  it("hạn cookie bằng hạn giỏ", () => {
    expect(cartCookieOptions("2027-01-23T08:00:00Z", true)).toEqual({
      httpOnly: true,
      secure: true,
      sameSite: "lax",
      path: "/",
      expires: new Date("2027-01-23T08:00:00Z"),
    })
  })

  it.each([[null], [""], ["x"]])("hạn %j → không đặt cookie", (expiresAt) => {
    expect(cartCookieOptions(expiresAt, true)).toBeNull()
  })
})
