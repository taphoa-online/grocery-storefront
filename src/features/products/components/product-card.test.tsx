import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ProductCard } from "@/features/products/components/product-card"
import type { ProductListItem } from "@/features/products/types"
import { t } from "@/locales"

const product: ProductListItem = {
  name: "Coca-Cola lon 330ml",
  slug: "coca-cola-lon-330ml",
  unit: "lon",
  brand: "Coca-Cola",
  price: 10_000,
  inStock: true,
  imageUrl: null,
}

describe("ProductCard", () => {
  it("cả thẻ là một liên kết đọc được tên, giá, đơn vị", () => {
    render(<ProductCard product={product} />)
    const link = screen.getByRole("link")
    expect(link).toHaveAttribute("href", "/san-pham/coca-cola-lon-330ml")
    expect(link).toHaveAccessibleName("Coca-Cola lon 330ml 10.000đ / lon")
  })

  it("chỉ hiện nhãn khi hết hàng", () => {
    const { rerender } = render(<ProductCard product={product} />)
    expect(screen.queryByText(t.product.outOfStock)).not.toBeInTheDocument()
    rerender(<ProductCard product={{ ...product, inStock: false }} />)
    expect(screen.getByText(t.product.outOfStock)).toBeVisible()
  })
})
