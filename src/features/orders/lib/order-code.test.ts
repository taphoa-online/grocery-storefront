import { expect, it } from "vitest"

import { parseOrderCode } from "@/features/orders/lib/order-code"

it.each(["DH7K2M9QXW", "dh7k2m9qxw", " DH 7K2M 9QXW ", "DH\u00a07K2M9QXW\n"])(
  "%j → DH7K2M9QXW",
  (raw) => {
    expect(parseOrderCode(raw)).toBe("DH7K2M9QXW")
  }
)

it.each([
  [undefined],
  [null],
  [7],
  [""],
  ["DH"],
  ["7K2M9QXW"],
  ["DH7K2M9QX"],
  ["DH7K2M9QXWW"],
  ["DH0K2M9QXW"],
  ["DH1K2M9QXW"],
  ["DHIK2M9QXW"],
  ["DHLK2M9QXW"],
  ["DHOK2M9QXW"],
  ["DH7K2M9QX/"],
])("%j → null", (raw) => {
  expect(parseOrderCode(raw)).toBeNull()
})
