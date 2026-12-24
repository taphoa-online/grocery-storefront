import type { CategoryRef } from "@/features/categories/types"
import type { ProductListItem, ProductPage } from "@/features/products/types"
import type { Found } from "@/lib/api/found"

/** Số danh mục gốc có mục hàng riêng và số sản phẩm mỗi mục (DESIGN.md Phần 3, câu 4). */
export const HOME_SECTION_LIMIT = 6
export const HOME_SECTION_SIZE = 5

export type HomeSection = {
  category: CategoryRef
  products: ProductListItem[]
}

export type HomeContent =
  | { kind: "sections"; sections: HomeSection[] }
  | { kind: "empty" }
  | { kind: "error"; error: unknown }

/**
 * Ghép danh mục với kết quả đọc sản phẩm cùng vị trí. Mục trống, vừa bị ẩn hoặc lỗi thì bỏ. Không còn mục nào mà có
 * lỗi → báo lỗi, vì không biết chắc cửa hàng thật sự trống.
 */
export function pickHomeSections(
  categories: readonly CategoryRef[],
  results: readonly PromiseSettledResult<Found<ProductPage>>[]
): HomeContent {
  const sections = categories.flatMap((category, index) => {
    const result = results[index]
    if (result?.status !== "fulfilled" || !result.value.ok) return []
    const products = result.value.data.items
    return products.length > 0 ? [{ category, products }] : []
  })
  if (sections.length > 0) return { kind: "sections", sections }
  const failed = results.find((result) => result.status === "rejected")
  return failed ? { kind: "error", error: failed.reason } : { kind: "empty" }
}
