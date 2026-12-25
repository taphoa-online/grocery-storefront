import type { Cart } from "@/features/cart/types"

/** Trang sản phẩm có thể hiện giá cũ vài phút. Trả giá mới khi khác giá trên trang, ngược lại `null`. */
export function findPriceChange(
  cart: Cart,
  slug: string,
  shownPrice: number
): number | null {
  const price = cart.items.find((item) => item.slug === slug)?.price ?? null
  return price !== shownPrice ? price : null
}
