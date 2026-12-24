import { expect, it } from "vitest"

import { buildBreadcrumb } from "@/features/categories/lib/breadcrumb"

const home = { name: "Trang chủ", href: "/" }
const root = { name: "Đồ uống", slug: "do-uong" }

it("danh mục gốc", () => {
  expect(buildBreadcrumb({ ...root, parent: null }, "Trang chủ")).toEqual([
    home,
    { name: "Đồ uống", href: "/danh-muc/do-uong" },
  ])
})

it("danh mục con có thêm danh mục cha", () => {
  const child = { name: "Bia", slug: "bia", parent: root }
  expect(buildBreadcrumb(child, "Trang chủ")).toEqual([
    home,
    { name: "Đồ uống", href: "/danh-muc/do-uong" },
    { name: "Bia", href: "/danh-muc/bia" },
  ])
})
