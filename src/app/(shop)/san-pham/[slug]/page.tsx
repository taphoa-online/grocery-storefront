import type { Metadata } from "next"

import {
  productMetadata,
  ProductPage,
} from "@/features/products/components/product-page"
import { PLACEHOLDER } from "@/lib/slug"

type Props = PageProps<"/san-pham/[slug]">

// Dựng xong cả trang rồi mới trả, nên slug không tồn tại có mã 404 thật.
export const ensureStatic = "navigation"

export const generateStaticParams = () => [{ slug: PLACEHOLDER }]

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return productMetadata({ rawSlug: (await params).slug })
}

export default async function Page({ params }: Props) {
  return <ProductPage rawSlug={(await params).slug} />
}
