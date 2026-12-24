import { SiteFooter } from "@/components/layout/site-footer"
import { getCategoryTree } from "@/features/categories/api/cached-categories"
import type { CategoryRef } from "@/features/categories/types"

/** Chân trang có danh mục gốc. Không tải được danh mục thì chỉ hiện tên cửa hàng, không làm hỏng cả trang. */
export async function CategoryFooter() {
  let categories: CategoryRef[] = []
  try {
    categories = await getCategoryTree()
  } catch (error) {
    console.error("Footer categories unavailable:", error)
  }
  return <SiteFooter categories={categories} />
}
