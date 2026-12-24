import { describe, expect, it } from "vitest"

import { getErrorDigest } from "@/lib/error-digest"

describe("getErrorDigest", () => {
  it("đọc digest của lỗi", () => {
    const error = Object.assign(new Error("x"), { digest: "4f1c" })
    expect(getErrorDigest(error)).toBe("4f1c")
  })

  it.each([
    [new Error("x")],
    [{ digest: "" }],
    [{ digest: 123 }],
    [{ digest: null }],
    ["4f1c"],
    [null],
    [undefined],
  ])("%j → null", (error) => {
    expect(getErrorDigest(error)).toBeNull()
  })
})
