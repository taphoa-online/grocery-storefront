import { describe, expect, it } from "vitest"

import { parseSlug, PLACEHOLDER } from "@/lib/slug"

describe("parseSlug", () => {
  it.each(["bia", "do-uong", "coca-cola-lon-330ml", "7", "a".repeat(120)])(
    "%s → hợp lệ",
    (slug) => {
      expect(parseSlug(slug)).toBe(slug)
    }
  )

  it.each([
    "",
    PLACEHOLDER,
    "Do-Uong",
    "đồ-uống",
    "a--b",
    "-a",
    "a-",
    "a b",
    "a\n",
    "..",
    "../admin",
    "a%2Fb",
    "a".repeat(121),
  ])("%j → null", (slug) => {
    expect(parseSlug(slug)).toBeNull()
  })

  it.each([[undefined], [null], [1], [["bia"]], [{ length: 1 }]])(
    "không phải chuỗi: %j → null",
    (raw) => {
      expect(parseSlug(raw)).toBeNull()
    }
  )
})
