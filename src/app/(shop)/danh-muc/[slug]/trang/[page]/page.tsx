import type { Metadata } from "next"
import { notFound, permanentRedirect } from "next/navigation"

import {
  categoryMetadata,
  CategoryPage,
} from "@/features/categories/components/category-page"
import { parsePageParam } from "@/lib/page-param"
import { categoryHref } from "@/lib/routes"
import { PLACEHOLDER } from "@/lib/slug"

type Props = PageProps<"/danh-muc/[slug]/trang/[page]">

export const ensureStatic = "navigation"

export const generateStaticParams = () => [
  { slug: PLACEHOLDER, page: PLACEHOLDER },
]

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, page } = await params
  const parsed = parsePageParam(page)
  if (parsed.kind !== "page") return {}
  return categoryMetadata({ rawSlug: slug, page: parsed.page })
}

export default async function Page({ params }: Props) {
  const { slug, page } = await params
  const parsed = parsePageParam(page)
  if (parsed.kind === "first") permanentRedirect(categoryHref(slug))
  if (parsed.kind === "invalid") notFound()
  return <CategoryPage rawSlug={slug} page={parsed.page} />
}
