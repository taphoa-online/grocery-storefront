import { describe, expect, it } from "vitest"

import {
  buildOrderPayload,
  parseOrderPayload,
  resolvePaymentMethod,
} from "@/features/checkout/lib/order-payload"
import { QUOTE, VALUES } from "@/test/checkout"

const ORDER = {
  quoteId: QUOTE,
  idempotencyKey: "5b0c0f5e-6d0f-4a52-9a53-0f7c1f0f8a11",
  paymentMethod: "COD",
} as const
const PAYLOAD = { ...VALUES, ...ORDER, note: null }

it("buildOrderPayload: ghi chú trống → null", () => {
  expect(buildOrderPayload(VALUES, ORDER)).toEqual(PAYLOAD)
  expect(buildOrderPayload({ ...VALUES, note: "x" }, ORDER).note).toBe("x")
})

describe("parseOrderPayload", () => {
  it("đúng → chỉ giữ trường đã biết", () => {
    expect(parseOrderPayload({ ...PAYLOAD, la: 1 } as typeof PAYLOAD)).toEqual({
      ok: true,
      payload: PAYLOAD,
    })
  })

  it("thông tin nhận hàng sai → lỗi theo ô", () => {
    expect(parseOrderPayload({ ...PAYLOAD, phone: "1" })).toEqual({
      ok: false,
      problems: { phone: "invalid" },
    })
  })

  it.each([
    [{ quoteId: "x" }],
    [{ quoteId: QUOTE.toUpperCase() }],
    [{ quoteId: null }],
    [{ idempotencyKey: "x" }],
    [{ paymentMethod: "CASH" }],
    [{ paymentMethod: undefined }],
  ])("%j → từ chối", (partial) => {
    expect(parseOrderPayload({ ...PAYLOAD, ...partial })).toEqual({
      ok: false,
      problems: {},
    })
  })

  it.each([[null], [undefined], [{}]])("%j → từ chối", (input) => {
    expect(parseOrderPayload(input).ok).toBe(false)
  })
})

it.each([
  ["COD", ["COD", "BANK_TRANSFER"], "COD"],
  ["BANK_TRANSFER", ["COD", "BANK_TRANSFER"], "BANK_TRANSFER"],
  ["BANK_TRANSFER", ["COD"], "COD"],
  ["COD", [], "COD"],
] as const)("resolvePaymentMethod %s trong %j → %s", (chosen, list, method) => {
  expect(resolvePaymentMethod(chosen, list)).toBe(method)
})
