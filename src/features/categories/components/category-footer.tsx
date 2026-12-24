import { unstable_rethrow } from "next/navigation"

import { SiteFooter } from "@/components/layout/site-footer"
import { getCategoryTree } from "@/features/categories/api/cached-categories"
import type { CategoryRef } from "@/features/categories/types"
import { getErrorDigest } from "@/lib/error-digest"

/** Chân trang có danh mục gốc. Không tải được danh mục thì chỉ hiện tên cửa hàng, không làm hỏng cả trang. */
export async function CategoryFooter() {
  let categories: CategoryRef[] = []
  try {
    categories = await getCategoryTree()
  } catch (error) {
    // Tín hiệu nội bộ của Next (vd. dừng dựng trang), không phải lỗi tải dữ liệu.
    unstable_rethrow(error)
    console.error("Footer categories unavailable:", getErrorDigest(error))
  }
  return <SiteFooter categories={categories} />
}
