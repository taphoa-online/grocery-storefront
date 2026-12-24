import { ProductCard } from "@/features/products/components/product-card"
import type { ProductListItem } from "@/features/products/types"

/** Lưới sản phẩm 2 / 3 / 4 / 5 cột (DESIGN.md 2.3). */
export function ProductGrid({
  products,
  eagerFirst = false,
}: {
  products: readonly ProductListItem[]
  /** Tải ngay ảnh đầu tiên; chỉ bật cho lưới đầu trang. */
  eagerFirst?: boolean
}) {
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
      {products.map((product, index) => (
        <li key={product.slug}>
          <ProductCard product={product} eager={eagerFirst && index === 0} />
        </li>
      ))}
    </ul>
  )
}
