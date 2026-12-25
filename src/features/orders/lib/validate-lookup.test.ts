import { expect, it } from "vitest"

import { validateLookup } from "@/features/orders/lib/validate-lookup"

it("đúng → giá trị đã chuẩn hoá", () => {
  expect(
    validateLookup({ code: " dh7k2m9qxw", phone: "+84 901 234 567" })
  ).toEqual({ ok: true, value: { code: "DH7K2M9QXW", phone: "0901234567" } })
})

it.each([
  [{ code: "x", phone: "0901234567" }, ["code"]],
  [{ code: "DH7K2M9QXW", phone: "" }, ["phone"]],
  [{ code: "", phone: "" }, ["code", "phone"]],
  [{ code: 1, phone: {} }, ["code", "phone"]],
  [{}, ["code", "phone"]],
  [null, ["code", "phone"]],
  [undefined, ["code", "phone"]],
])("%j → sai %j", (input, invalid) => {
  expect(validateLookup(input)).toEqual({ ok: false, invalid })
})
