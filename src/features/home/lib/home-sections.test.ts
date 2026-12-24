import { describe, expect, it } from "vitest"

import { pickHomeSections } from "@/features/home/lib/home-sections"
import type { ProductListItem, ProductPage } from "@/features/products/types"
import type { Found } from "@/lib/api/found"

type Result = PromiseSettledResult<Found<ProductPage>>

const drinks = { name: "Đồ uống", slug: "do-uong" }
const spices = { name: "Gia vị", slug: "gia-vi" }
const product = { slug: "bia" } as ProductListItem
const loaded = (...items: ProductListItem[]): Result => ({
  status: "fulfilled",
  value: { ok: true, data: { items } as ProductPage },
})
const hidden: Result = { status: "fulfilled", value: { ok: false } }
const failed = (reason: unknown): Result => ({ status: "rejected", reason })

describe("pickHomeSections", () => {
  it("giữ thứ tự danh mục", () => {
    expect(
      pickHomeSections([drinks, spices], [loaded(product), loaded(product)])
    ).toEqual({
      kind: "sections",
      sections: [
        { category: drinks, products: [product] },
        { category: spices, products: [product] },
      ],
    })
  })

  it.each([
    ["trống", loaded()],
    ["vừa bị ẩn", hidden],
    ["lỗi", failed("x")],
  ])("một mục %s → chỉ bỏ mục đó", (_, result) => {
    expect(
      pickHomeSections([drinks, spices], [result, loaded(product)])
    ).toEqual({
      kind: "sections",
      sections: [{ category: spices, products: [product] }],
    })
  })

  it("mọi mục đều trống hoặc bị ẩn → trống", () => {
    expect(pickHomeSections([drinks, spices], [loaded(), hidden])).toEqual({
      kind: "empty",
    })
  })

  it("chưa có danh mục → trống", () => {
    expect(pickHomeSections([], [])).toEqual({ kind: "empty" })
  })

  it("không có mục nào và có lỗi → báo lỗi đầu tiên", () => {
    expect(pickHomeSections([drinks, spices], [loaded(), failed("a")])).toEqual(
      { kind: "error", error: "a" }
    )
    expect(
      pickHomeSections([drinks, spices], [failed("a"), failed("b")])
    ).toEqual({ kind: "error", error: "a" })
  })
})
