/** Hợp đồng: grocery-backend/docs/api/cart.md. */
export type CartItemStatus =
  "AVAILABLE" | "INSUFFICIENT_STOCK" | "OUT_OF_STOCK" | "UNAVAILABLE"

export type CartItem = {
  slug: string
  name: string
  unit: string
  imageUrl: string | null
  quantity: number
  status: CartItemStatus
  /** `null` khi UNAVAILABLE. */
  price: number | null
  /** Giá lúc khách thêm hoặc sửa gần nhất, chỉ có khi khác `price`. */
  previousPrice: number | null
  /** Chỉ có khi AVAILABLE. */
  lineTotal: number | null
}

export type Cart = {
  items: CartItem[]
  itemCount: number
  totalQuantity: number
  subtotal: number
  readyToCheckout: boolean
  /** ISO-8601; `null` khi chưa có giỏ. */
  expiresAt: string | null
}

export type CartFailure = {
  code: string
  /** Tổng số lượng tối đa của món trong giỏ khi không đủ hàng; 0 là hết hàng. */
  max: number | null
  /** Không biết backend đã ghi hay chưa → gửi lại đúng yêu cầu cũ. */
  outcomeUnknown: boolean
}

/** Kết quả Server Action gửi xuống trình duyệt. Không bao giờ chứa mã giỏ. */
export type CartResult =
  | { ok: true; cart: Cart }
  | {
      ok: false
      failure: CartFailure
      /** Giỏ hiện tại đọc lại sau lỗi; `null` khi không đọc được. */
      cart: Cart | null
    }
