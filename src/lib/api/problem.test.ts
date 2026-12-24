import { describe, expect, it } from "vitest"

import { ApiError } from "@/lib/api/api-error"
import {
  isNotFound,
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
    })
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

describe("isNotFound", () => {
  const error = (status: number, code: string) =>
    new ApiError({ status, code, traceId: null })

  it.each(["PRODUCT_NOT_FOUND", "CATEGORY_NOT_FOUND"])("404 %s", (code) => {
    expect(isNotFound(error(404, code))).toBe(true)
  })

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
