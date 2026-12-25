import { expect, it } from "vitest"

import { parseUuid } from "@/lib/uuid"

const ID = "5b0c0f5e-6d0f-4a52-9a53-0f7c1f0f8a11"

it.each([ID, ID.toUpperCase()])("%s → hợp lệ", (id) => {
  expect(parseUuid(id)).toBe(id)
})

it.each([
  [undefined],
  [null],
  [1],
  [{}],
  [[ID]],
  [""],
  [ID.slice(1)],
  [`${ID}0`],
  [`${ID}\n`],
  [ID.replaceAll("-", "")],
  [ID.replace("5b", "zz")],
])("%j → null", (raw) => {
  expect(parseUuid(raw)).toBeNull()
})
