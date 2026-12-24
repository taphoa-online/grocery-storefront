import type { CategoryRef } from "@/features/categories/types"
import { categoryHref, HOME_HREF } from "@/lib/routes"

export type BreadcrumbItem = { name: string; href: string }

/** Trang chủ › danh mục cha (nếu có) › danh mục. */
export function buildBreadcrumb(
  category: CategoryRef & { parent: CategoryRef | null },
  homeName: string
): BreadcrumbItem[] {
  const path = category.parent ? [category.parent, category] : [category]
  return [
    { name: homeName, href: HOME_HREF },
    ...path.map(({ name, slug }) => ({ name, href: categoryHref(slug) })),
  ]
}
