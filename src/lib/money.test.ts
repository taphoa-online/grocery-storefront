import { describe, expect, it } from "vitest"

import { formatNumber, formatVnd } from "@/lib/money"

describe("formatNumber / formatVnd", () => {
  it.each([
    [0, "0"],
    [1, "1"],
    [999, "999"],
    [1000, "1.000"],
    [10_000, "10.000"],
    [1_000_000_000, "1.000.000.000"],
  ])("%i → %s", (value, text) => {
    expect(formatNumber(value)).toBe(text)
    expect(formatVnd(value)).toBe(`${text}đ`)
  })
})
