import { describe, expect, it } from "vitest"

import { buildGallery } from "@/features/products/lib/gallery"

const A = "/api/images/a.jpg"
const B = "/api/images/b.jpg"
const placeholder = [{ url: null, position: 1 }]

describe("buildGallery", () => {
  it("giữ thứ tự, đánh số từ 1", () => {
    expect(buildGallery([B, A])).toEqual([
      { url: B, position: 1 },
      { url: A, position: 2 },
    ])
  })

  it("chưa có ảnh → một ảnh thay thế", () => {
    expect(buildGallery([])).toEqual(placeholder)
  })

  it("bỏ địa chỉ lạ và ảnh trùng, số thứ tự vẫn liền nhau", () => {
    const urls = ["https://evil.example/a.jpg", A, A, "", B]
    expect(buildGallery(urls)).toEqual([
      { url: A, position: 1 },
      { url: B, position: 2 },
    ])
  })

  it("toàn địa chỉ lạ → ảnh thay thế", () => {
    expect(buildGallery(["//evil.example/a.jpg"])).toEqual(placeholder)
  })
})
