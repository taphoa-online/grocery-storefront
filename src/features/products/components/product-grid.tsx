import { ProductCard } from "@/features/products/components/product-card"
import { GRID, gridItemClass } from "@/features/products/lib/grid-class"
import type { ProductListItem } from "@/features/products/types"

export function ProductGrid({
  products,
  eagerFirst = false,
  oneRow = false,
}: {
  products: readonly ProductListItem[]
  /** Tải ngay ảnh đầu tiên; chỉ bật cho lưới đầu trang. */
  eagerFirst?: boolean
  /** Chỉ hiện vừa một hàng (điện thoại hai hàng), cho trang chủ. */
  oneRow?: boolean
}) {
  return (
    <ul className={GRID}>
      {products.map((product, index) => (
        <li key={product.slug} className={gridItemClass(index, oneRow)}>
          <ProductCard product={product} eager={eagerFirst && index === 0} />
        </li>
      ))}
    </ul>
  )
}
