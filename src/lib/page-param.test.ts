import { describe, expect, it } from "vitest"

import { parsePageParam } from "@/lib/page-param"

describe("parsePageParam", () => {
  it.each([
    ["2", 2],
    ["10", 10],
    ["100000", 100_000],
  ])("%j → trang %i", (raw, page) => {
    expect(parsePageParam(raw)).toEqual({ kind: "page", page })
  })

  it("trang 1 → chuyển về địa chỉ gốc", () => {
    expect(parsePageParam("1")).toEqual({ kind: "first" })
  })

  it.each([
    "",
    "0",
    "01",
    "02",
    "-2",
    "+2",
    "2.5",
    "1e3",
    "abc",
    "_",
    " 2",
    "2\n",
    "100001",
    "9999999",
  ])("%j → sai", (raw) => {
    expect(parsePageParam(raw)).toEqual({ kind: "invalid" })
  })
})
