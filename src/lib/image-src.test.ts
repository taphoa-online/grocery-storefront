import { describe, expect, it } from "vitest"

import { resolveImageSrc } from "@/lib/image-src"

describe("resolveImageSrc", () => {
  it.each([
    "/api/images/0b0e3a52-1c1d-4e6f-8a9b-0123456789ab.jpg",
    "/api/images/a_b.webp",
  ])("%s → giữ nguyên", (url) => {
    expect(resolveImageSrc(url)).toBe(url)
  })

  it.each([
    [null],
    [undefined],
    [""],
    ["/api/images/"],
    ["/api/images/a.jpg?w=1"],
    ["/api/images/../products/a"],
    ["/api/images/.."],
    ["/api/images/a/b.jpg"],
    ["/api/images/a.jpg\n"],
    ["/api/products/a"],
    ["//evil.example/api/images/a.jpg"],
    ["https://evil.example/api/images/a.jpg"],
    ["javascript:alert(1)"],
  ])("%j → null", (url) => {
    expect(resolveImageSrc(url)).toBeNull()
  })
})
