import { expect, it } from "vitest"

import { parseQuantity } from "@/lib/quantity"

it.each([
  [1, 1],
  [99, 99],
  ["1", 1],
  [" 12 ", 12],
  ["007", 7],
])("%j → %i", (raw, value) => {
  expect(parseQuantity(raw)).toBe(value)
})

it.each([
  [0],
  [100],
  [-1],
  [1.5],
  [NaN],
  [Infinity],
  [""],
  [" "],
  ["1.5"],
  ["1e1"],
  ["-1"],
  ["hai"],
  ["100"],
  [null],
  [undefined],
  [[1]],
  [{}],
])("%j → null", (raw) => {
  expect(parseQuantity(raw)).toBeNull()
})
