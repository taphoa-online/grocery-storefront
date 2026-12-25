import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { Breadcrumb } from "@/components/patterns/breadcrumb"
import { Badge } from "@/components/ui/badge"
import { AddToCart } from "@/features/cart/components/add-to-cart"
import { buildBreadcrumb } from "@/features/categories/lib/breadcrumb"
import { getProduct } from "@/features/products/api/cached-products"
import { ProductGallery } from "@/features/products/components/product-gallery"
import { buildGallery } from "@/features/products/lib/gallery"
import { buildMetaDescription } from "@/lib/meta-description"
import { formatVnd } from "@/lib/money"
import { parseSlug } from "@/lib/slug"
import { t } from "@/locales"

type Props = { rawSlug: string }

export async function productMetadata({ rawSlug }: Props): Promise<Metadata> {
  const slug = parseSlug(rawSlug)
  const product = slug ? await getProduct(slug) : null
  if (!product?.ok) return {}
  const { name, description } = product.data
  return { title: name, description: buildMetaDescription(description) }
}

/** Trang chi tiết sản phẩm (DESIGN.md 2.5). */
export async function ProductPage({ rawSlug }: Props) {
  const slug = parseSlug(rawSlug)
  if (!slug) notFound()
  const result = await getProduct(slug)
  if (!result.ok) notFound()
  const { name, brand, price, unit, inStock, description, images, category } =
    result.data
  return (
    <div className="page-frame flex flex-col gap-6 py-6 lg:py-8">
      <Breadcrumb items={buildBreadcrumb(category, t.common.home)} />
      {/* Dưới 1024px cột phải tan ra (`contents`) để vùng mua xuống cuối trang và dính ở đáy màn hình. */}
      <div className="flex flex-col gap-x-12 gap-y-8 lg:grid lg:grid-cols-[minmax(0,40rem)_minmax(0,22.5rem)]">
        <ProductGallery key={slug} images={buildGallery(images)} name={name} />
        <div className="contents lg:sticky lg:top-24 lg:row-span-2 lg:flex lg:flex-col lg:gap-4 lg:self-start">
          <div className="flex flex-col gap-1">
            {brand && (
              <p className="text-body wrap-anywhere text-ink-2">{brand}</p>
            )}
            <h1 className="text-page-title wrap-anywhere">{name}</h1>
          </div>
          <div className="sticky bottom-0 z-10 order-last -mx-4 flex flex-col gap-3 border-t border-hairline bg-canvas px-4 py-3 sm:-mx-6 sm:px-6 lg:static lg:order-none lg:mx-0 lg:border-0 lg:p-0">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <p className="wrap-anywhere">
                <span className="text-price lg:text-price-lg">
                  {formatVnd(price)}
                </span>{" "}
                <span className="text-ink-2">{t.product.perUnit(unit)}</span>
              </p>
              <Badge tone={inStock ? "success" : "neutral"}>
                {inStock ? t.product.inStock : t.product.outOfStock}
              </Badge>
            </div>
            <AddToCart
              key={slug}
              slug={slug}
              name={name}
              price={price}
              inStock={inStock}
            />
          </div>
        </div>
        {description && (
          <section className="flex flex-col gap-2">
            <h2 className="text-section-title">{t.product.description}</h2>
            <p className="max-w-prose wrap-anywhere whitespace-pre-line">
              {description}
            </p>
          </section>
        )}
      </div>
    </div>
  )
}
