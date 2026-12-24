import { describe, expect, it } from "vitest"

import { categoryHref, productHref } from "@/lib/routes"

describe("categoryHref", () => {
  it.each([
    [undefined, "/danh-muc/do-uong"],
    [1, "/danh-muc/do-uong"],
    [2, "/danh-muc/do-uong/trang/2"],
  ])("trang %j → %s", (page, href) => {
    expect(categoryHref("do-uong", page)).toBe(href)
  })
})

it("slug lạ không đổi được đường dẫn", () => {
  expect(categoryHref("../a?b")).toBe("/danh-muc/..%2Fa%3Fb")
  expect(productHref("a/b")).toBe("/san-pham/a%2Fb")
})

it("productHref", () => {
  expect(productHref("coca-cola")).toBe("/san-pham/coca-cola")
})
