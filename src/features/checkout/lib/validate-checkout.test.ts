import { describe, expect, it } from "vitest"

import {
  firstProblem,
  toFieldProblems,
  validateCheckout,
} from "@/features/checkout/lib/validate-checkout"
import { VALUES } from "@/test/checkout"

const problems = (values: Record<string, unknown>) => {
  const result = validateCheckout({ ...VALUES, ...values })
  return result.ok ? null : result.problems
}

describe("validateCheckout", () => {
  it("chuẩn hoá: gộp khoảng trắng, NFC, số điện thoại; ghi chú giữ xuống dòng", () => {
    expect(
      validateCheckout({
        ...VALUES,
        recipientName: "  Nguyễn\u00a0 Văn\tA ".normalize("NFD"),
        phone: "+84 901.234.567",
        note: " Gọi trước\n\nCổng sau ",
      })
    ).toEqual({
      ok: true,
      value: { ...VALUES, note: "Gọi trước\n\nCổng sau" },
    })
  })

  it("thiếu hết → báo từng ô bắt buộc, không báo ghi chú", () => {
    const all = {
      recipientName: "required",
      phone: "required",
      addressLine: "required",
      ward: "required",
      province: "required",
    }
    for (const input of [null, undefined, {}, { recipientName: 1, phone: [] }])
      expect(validateCheckout(input)).toEqual({ ok: false, problems: all })
  })

  it.each([
    ["recipientName", 100],
    ["addressLine", 200],
    ["ward", 100],
    ["province", 100],
    ["note", 500],
  ])("%s: tối đa %i ký tự", (field, max) => {
    expect(problems({ [field]: "a".repeat(max) })).toBeNull()
    expect(problems({ [field]: "a".repeat(max + 1) })).toEqual({
      [field]: "tooLong",
    })
  })

  it.each([
    [{ recipientName: "   " }, { recipientName: "required" }],
    [{ phone: "123" }, { phone: "invalid" }],
    [{ ward: "a\u0000b" }, { ward: "invalid" }],
    [{ ward: "a\ud800b" }, { ward: "invalid" }],
    [{ note: "a\u0007b" }, { note: "invalid" }],
    [{ note: "a\udc00" }, { note: "invalid" }],
    [{ note: "a\r\n\tb 🏠" }, null],
    [{ recipientName: "Bé 🏠" }, null],
  ])("%j → %j", (values, expected) => {
    expect(problems(values)).toEqual(expected)
  })
})

it("toFieldProblems: theo lý do, bỏ trường không có trên form", () => {
  const error = (field: string, reason: string) => ({
    field,
    reason,
    params: {},
  })
  expect(
    toFieldProblems([
      error("ward", "REQUIRED"),
      error("note", "TOO_LONG"),
      error("phone", "INVALID_FORMAT"),
      error("quoteId", "REQUIRED"),
    ])
  ).toEqual({ ward: "required", note: "tooLong", phone: "invalid" })
  expect(toFieldProblems([])).toEqual({})
})

it("firstProblem: theo thứ tự trên form", () => {
  expect(firstProblem({ note: "tooLong", phone: "invalid" })).toBe("phone")
  expect(firstProblem({ phone: undefined })).toBeNull()
  expect(firstProblem({})).toBeNull()
})
