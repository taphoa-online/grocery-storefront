import type { Metadata } from "next"

import {
  categoryMetadata,
  CategoryPage,
} from "@/features/categories/components/category-page"
import { PLACEHOLDER } from "@/lib/slug"

type Props = PageProps<"/danh-muc/[slug]">

// Dựng xong cả trang rồi mới trả, nên slug không tồn tại có mã 404 thật.
export const ensureStatic = "navigation"

export const generateStaticParams = () => [{ slug: PLACEHOLDER }]

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return categoryMetadata({ rawSlug: (await params).slug, page: 1 })
}

export default async function Page({ params }: Props) {
  return <CategoryPage rawSlug={(await params).slug} page={1} />
}
