import Link from "next/link"

import type { CategoryRef } from "@/features/categories/types"
import { categoryHref } from "@/lib/routes"

/** Dải danh mục cuộn ngang (DESIGN.md 2.5). Tràn ra sát mép màn hình để thấy còn chip phía sau. */
export function CategoryChips({
  categories,
  label,
}: {
  categories: readonly CategoryRef[]
  label: string
}) {
  if (categories.length === 0) return null
  return (
    <nav aria-label={label} className="-mx-4 sm:-mx-6 lg:-mx-8">
      {/* Đệm 4px trên dưới để vòng focus không bị khung cuộn cắt. */}
      <ul className="flex gap-2 overflow-x-auto px-4 py-1 sm:px-6 lg:px-8">
        {categories.map(({ name, slug }) => (
          <li key={slug} className="shrink-0">
            <Link
              href={categoryHref(slug)}
              className="flex h-11 max-w-60 items-center rounded-pill bg-surface-2 px-4 text-body-strong hover:bg-brand-50"
            >
              <span className="truncate">{name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
