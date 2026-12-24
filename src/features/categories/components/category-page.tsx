import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import { Breadcrumb } from "@/components/patterns/breadcrumb"
import { Pagination } from "@/components/patterns/pagination"
import { buttonClass } from "@/components/ui/button"
import {
  getCategory,
  getCategoryProducts,
} from "@/features/categories/api/cached-categories"
import { PRODUCTS_PER_PAGE } from "@/features/categories/api/fetch-categories"
import { CategoryChips } from "@/features/categories/components/category-chips"
import { buildBreadcrumb } from "@/features/categories/lib/breadcrumb"
import { resolveListState } from "@/features/categories/lib/list-state"
import { ProductGrid } from "@/features/products/components/product-grid"
import { buildMetaDescription } from "@/lib/meta-description"
import { categoryHref, HOME_HREF } from "@/lib/routes"
import { parseSlug } from "@/lib/slug"
import { t } from "@/locales"

type Props = { rawSlug: string; page: number }

export async function categoryMetadata({
  rawSlug,
  page,
}: Props): Promise<Metadata> {
  const slug = parseSlug(rawSlug)
  const category = slug ? await getCategory(slug) : null
  if (!category?.ok) return {}
  const { name, description } = category.data
  return {
    title: page > 1 ? t.category.pageTitle(name, page) : name,
    description: buildMetaDescription(description),
  }
}

/** Trang danh mục, dùng chung cho "/danh-muc/<slug>" và "/danh-muc/<slug>/trang/<số>". */
export async function CategoryPage({ rawSlug, page }: Props) {
  const slug = parseSlug(rawSlug)
  if (!slug) notFound()
  const [category, products] = await Promise.all([
    getCategory(slug),
    getCategoryProducts(slug, page, PRODUCTS_PER_PAGE),
  ])
  if (!category.ok || !products.ok) notFound()
  const { items, totalPages } = products.data
  const state = resolveListState(page, items.length)
  if (state === "not-found") notFound()

  const { name, description, children } = category.data
  return (
    <div className="page-frame flex flex-col gap-6 py-6 lg:py-8">
      <Breadcrumb
        items={buildBreadcrumb(category.data, t.common.home)}
        lastIsCurrent
      />
      <div className="flex flex-col gap-2">
        <h1 className="text-page-title wrap-anywhere">{name}</h1>
        {description && page === 1 && (
          <p className="max-w-prose wrap-anywhere whitespace-pre-line text-ink-2">
            {description}
          </p>
        )}
      </div>
      <CategoryChips categories={children} label={t.category.children} />
      {state === "empty" ? (
        <div className="flex flex-col items-start gap-4 py-6">
          <p>{t.category.empty}</p>
          <Link href={HOME_HREF} className={buttonClass("secondary")}>
            {t.category.browseOthers}
          </Link>
        </div>
      ) : (
        <ProductGrid products={items} eagerFirst />
      )}
      <Pagination
        page={page}
        totalPages={totalPages}
        hrefOf={(target) => categoryHref(slug, target)}
      />
    </div>
  )
}
