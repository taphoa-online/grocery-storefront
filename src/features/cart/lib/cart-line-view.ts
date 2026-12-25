import type { CartItem } from "@/features/cart/types"

export type CartLineView = {
  /** Mở được trang sản phẩm. */
  linked: boolean
  /** Sửa được số lượng; không thì chỉ bỏ được món. */
  editable: boolean
  /** Lý do chưa mua được, là khoá của `t.cart.problem`. */
  problem: "notEnough" | "outOfStock" | "unavailable" | null
  /** Giá cũ cần gạch ngang. */
  oldPrice: number | null
}

/** Dòng trong giỏ hiện gì theo trạng thái món. Trạng thái lạ: chỉ cho bỏ, coi như ngừng bán. */
export function cartLineView({
  status,
  price,
  previousPrice,
}: Pick<CartItem, "status" | "price" | "previousPrice">): CartLineView {
  const oldPrice = price !== null ? previousPrice : null
  switch (status) {
    case "AVAILABLE":
      return { linked: true, editable: true, problem: null, oldPrice }
    case "INSUFFICIENT_STOCK":
      return { linked: true, editable: true, problem: "notEnough", oldPrice }
    case "OUT_OF_STOCK":
      return { linked: true, editable: false, problem: "outOfStock", oldPrice }
    default:
      return {
        linked: false,
        editable: false,
        problem: "unavailable",
        oldPrice: null,
      }
  }
}
