import { describe, expect, it } from "vitest"

import { buildApiUrl } from "@/lib/api/build-api-url"

const BASE = "http://api.test"

describe("buildApiUrl", () => {
  it("ghép các đoạn và tham số", () => {
    const url = buildApiUrl(BASE, ["api", "categories", "bia", "products"], {
      page: 2,
      size: 20,
    })
    expect(url).toBe(`${BASE}/api/categories/bia/products?page=2&size=20`)
  })

  it("bỏ tham số null, undefined; giữ 0, false, chuỗi rỗng", () => {
    const params = { a: null, b: undefined, c: 0, d: false, e: "" }
    expect(buildApiUrl(BASE, ["api"], params)).toBe(
      `${BASE}/api?c=0&d=false&e=`
    )
  })

  it.each([
    ["a/b", "a%2Fb"],
    ["a?x=1#y", "a%3Fx%3D1%23y"],
    ["//evil.example", "%2F%2Fevil.example"],
    ["https://evil.example", "https%3A%2F%2Fevil.example"],
    ["cà phê", "c%C3%A0%20ph%C3%AA"],
  ])("mã hoá slug %j", (slug, encoded) => {
    const url = buildApiUrl(BASE, ["api", "products", slug])
    expect(url).toBe(`${BASE}/api/products/${encoded}`)
    expect(new URL(url).origin).toBe(BASE)
  })

  it.each([[""], ["."], [".."]])("từ chối đoạn %j", (segment) => {
    expect(() => buildApiUrl(BASE, ["api", segment])).toThrow(RangeError)
  })
})
