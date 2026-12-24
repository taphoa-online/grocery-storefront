import Link from "next/link"
import { unstable_rethrow } from "next/navigation"

import {
  getCategoryProducts,
  getCategoryTree,
} from "@/features/categories/api/cached-categories"
import { CategoryChips } from "@/features/categories/components/category-chips"
import {
  HOME_SECTION_LIMIT,
  HOME_SECTION_SIZE,
  pickHomeSections,
  type HomeSection,
} from "@/features/home/lib/home-sections"
import { ProductGrid } from "@/features/products/components/product-grid"
import { getErrorDigest } from "@/lib/error-digest"
import { categoryHref } from "@/lib/routes"
import { t } from "@/locales"

function Section({
  section: { category, products },
  first,
}: {
  section: HomeSection
  first: boolean
}) {
  const headingId = `muc-${category.slug}`
  return (
    <section aria-labelledby={headingId} className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-4">
        <h2 id={headingId} className="text-section-title wrap-anywhere">
          {category.name}
        </h2>
        <Link
          href={categoryHref(category.slug)}
          aria-label={t.home.viewAllOf(category.name)}
          className="inline-flex min-h-11 shrink-0 items-center rounded-sm text-body-strong text-brand-600 hover:underline"
        >
          {t.home.viewAll}
        </Link>
      </div>
      <ProductGrid products={products} eagerFirst={first} oneRow />
    </section>
  )
}

/** Dải danh mục và các mục hàng (DESIGN.md Phần 3, câu 4). */
export async function HomeContent() {
  const tree = await getCategoryTree()
  const categories = tree.slice(0, HOME_SECTION_LIMIT)
  const results = await Promise.allSettled(
    categories.map(({ slug }) =>
      getCategoryProducts(slug, 1, HOME_SECTION_SIZE)
    )
  )
  for (const result of results) {
    if (result.status !== "rejected") continue
    unstable_rethrow(result.reason)
    console.error("Home section unavailable:", getErrorDigest(result.reason))
  }
  const content = pickHomeSections(categories, results)
  if (content.kind === "error") throw content.error
  return (
    <>
      <CategoryChips categories={tree} label={t.home.categories} />
      {content.kind === "empty" ? (
        <p className="text-ink-2">{t.home.preparing}</p>
      ) : (
        content.sections.map((section, index) => (
          <Section
            key={section.category.slug}
            section={section}
            first={index === 0}
          />
        ))
      )}
    </>
  )
}
