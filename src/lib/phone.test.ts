import { expect, it } from "vitest"

import { normalizePhone } from "@/lib/phone"

it.each([
  "0901234567",
  " 090 123 45 67 ",
  "090.123.4567",
  "(090) 123-4567",
  "090\u00a0123\u00a04567",
  "+84901234567",
  "84901234567",
  "+84 (0)90 123 4567",
])("%j → 0901234567", (raw) => {
  expect(normalizePhone(raw)).toBe("0901234567")
})

it.each([
  [undefined],
  [null],
  [901234567],
  [""],
  ["   "],
  ["090123456"],
  ["09012345678"],
  ["0201234567"],
  ["+85901234567"],
  ["090123456a"],
  ["0901234567,0901234568"],
])("%j → null", (raw) => {
  expect(normalizePhone(raw)).toBeNull()
})
