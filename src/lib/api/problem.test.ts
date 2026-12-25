import { describe, expect, it } from "vitest"

import { ApiError } from "@/lib/api/api-error"
import {
  isNotFound,
  isOutcomeUnknown,
  parseProblem,
  toTransportErrorInfo,
} from "@/lib/api/problem"

describe("parseProblem", () => {
  it("đọc code và traceId của problem+json", () => {
    const body = { code: "PRODUCT_NOT_FOUND", traceId: "4f1c-a", detail: "x" }
    expect(parseProblem(404, body, "req")).toEqual({
      status: 404,
      code: "PRODUCT_NOT_FOUND",
      traceId: "4f1c-a",
      errors: [],
    })
  })

  it("giữ errors[], bỏ phần tử hỏng và trường thừa", () => {
    const errors = [
      { field: "quantity", reason: "MAX", params: { max: 3 }, message: "x" },
      { field: "phone", reason: "REQUIRED", params: null },
      { field: "thiếu reason" },
      { field: 1, reason: "MAX" },
      null,
      "x",
    ]
    expect(parseProblem(422, { code: "X", errors }, "req").errors).toEqual([
      { field: "quantity", reason: "MAX", params: { max: 3 } },
      { field: "phone", reason: "REQUIRED", params: {} },
    ])
  })

  it.each([[undefined], [null], ["x"], [{}]])("errors %j → []", (errors) => {
    expect(parseProblem(400, { code: "X", errors }, "req").errors).toEqual([])
  })

  it.each([
    ["thiếu", { code: "X" }],
    ["rỗng", { code: "X", traceId: "" }],
    ["không phải chuỗi", { code: "X", traceId: 1 }],
    ["mã điều khiển của Next", { code: "X", traceId: "NEXT_REDIRECT;/x" }],
    ["quá 64 ký tự", { code: "X", traceId: "a".repeat(65) }],
  ])("traceId %s → dùng mã đã gửi", (_, body) => {
    expect(parseProblem(500, body, "req").traceId).toBe("req")
  })

  it.each([
    ["HTML", "<html>502</html>"],
    ["null", null],
    ["undefined", undefined],
    ["mảng", []],
    ["thiếu code", { title: "x" }],
    ["code rỗng", { code: "" }],
    ["code không phải chuỗi", { code: 1 }],
  ])("body %s → UNEXPECTED_RESPONSE", (_, body) => {
    expect(parseProblem(502, body, "req")).toEqual({
      status: 502,
      code: "UNEXPECTED_RESPONSE",
      traceId: "req",
      errors: [],
    })
  })
})

describe("toTransportErrorInfo", () => {
  it.each([
    ["quá giờ", new DOMException("x", "TimeoutError"), "TIMEOUT"],
    ["mất mạng", new TypeError("fetch failed"), "NETWORK_ERROR"],
    ["lỗi khác", new RangeError("x"), "UNKNOWN"],
    ["null", null, "UNKNOWN"],
    ["chuỗi", "x", "UNKNOWN"],
  ])("%s", (_, cause, code) => {
    expect(toTransportErrorInfo(cause, "req")).toEqual({
      status: 0,
      code,
      traceId: "req",
    })
  })
})

describe("isOutcomeUnknown", () => {
  const error = (status: number, code: string) =>
    new ApiError({ status, code, traceId: null })

  it.each([
    ["mất mạng", error(0, "NETWORK_ERROR")],
    ["quá giờ", error(0, "TIMEOUT")],
    ["500", error(500, "INTERNAL_ERROR")],
    ["200 nhưng body lạ", error(200, "UNEXPECTED_RESPONSE")],
    ["4xx của proxy", error(429, "UNEXPECTED_RESPONSE")],
    ["không phải ApiError", new Error("x")],
    ["null", null],
  ])("%s → chưa rõ", (_, value) => {
    expect(isOutcomeUnknown(value)).toBe(true)
  })

  it.each([
    [400, "VALIDATION_FAILED"],
    [409, "ORDER_QUOTE_CHANGED"],
    [422, "CART_STOCK_INSUFFICIENT"],
    [499, "X"],
  ])("%i %s → chắc chắn chưa ghi", (status, code) => {
    expect(isOutcomeUnknown(error(status, code))).toBe(false)
  })
})

describe("isNotFound", () => {
  const error = (status: number, code: string) =>
    new ApiError({ status, code, traceId: null })

  it.each(["PRODUCT_NOT_FOUND", "CATEGORY_NOT_FOUND", "ORDER_NOT_FOUND"])(
    "404 %s",
    (code) => {
      expect(isNotFound(error(404, code))).toBe(true)
    }
  )

  it.each([
    ["404 của proxy", error(404, "UNEXPECTED_RESPONSE")],
    ["404 sai địa chỉ API", error(404, "NOT_FOUND")],
    ["đúng mã nhưng không phải 404", error(500, "PRODUCT_NOT_FOUND")],
    ["503", error(503, "INTERNAL_ERROR")],
    ["không phải ApiError", { status: 404, code: "PRODUCT_NOT_FOUND" }],
    ["null", null],
  ])("%s → không phải", (_, value) => {
    expect(isNotFound(value)).toBe(false)
  })
})

describe("ApiError.digest", () => {
  it("bằng traceId", () => {
    const error = new ApiError({ status: 500, code: "X", traceId: "4f1c" })
    expect(error.digest).toBe("4f1c")
  })

  it("không có traceId → không đặt, để Next tự sinh", () => {
    const error = new ApiError({ status: 500, code: "X", traceId: null })
    expect("digest" in error).toBe(false)
  })
})
