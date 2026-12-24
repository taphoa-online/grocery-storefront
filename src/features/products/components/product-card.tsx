import Link from "next/link"

import { ProductImage } from "@/components/patterns/product-image"
import { Badge } from "@/components/ui/badge"
import type { ProductListItem } from "@/features/products/types"
import { formatVnd } from "@/lib/money"
import { productHref } from "@/lib/routes"
import { t } from "@/locales"

/** Khớp số cột của ProductGrid (DESIGN.md 2.3). */
const IMAGE_SIZES =
  "(min-width: 1280px) 230px, (min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"

/** Thẻ sản phẩm (DESIGN.md 2.5): cả thẻ là một liên kết. */
export function ProductCard({
  product,
  eager = false,
}: {
  product: ProductListItem
  eager?: boolean
}) {
  return (
    <Link
      href={productHref(product.slug)}
      className="group flex flex-col gap-2 rounded-lg"
    >
      <ProductImage
        url={product.imageUrl}
        alt=""
        sizes={IMAGE_SIZES}
        eager={eager}
      />
      <span className="line-clamp-2 text-body wrap-anywhere group-hover:underline sm:text-body-lg">
        {product.name}
      </span>{" "}
      <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
        <span className="wrap-anywhere">
          <span className="text-price">{formatVnd(product.price)}</span>{" "}
          <span className="text-caption text-ink-2">
            {t.product.perUnit(product.unit)}
          </span>
        </span>
        {!product.inStock && (
          <Badge tone="neutral">{t.product.outOfStock}</Badge>
        )}
      </span>
    </Link>
  )
}
