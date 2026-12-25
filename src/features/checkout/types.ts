import type { CartItem } from "@/features/cart/types"
import type { PaymentMethod } from "@/features/orders/types"

/** Hợp đồng: grocery-backend/docs/api/orders.md, `GET /api/checkout`. */
export type Checkout = {
  /** Dấu vân tay của bảng giá khách đang xem; `null` khi giỏ chưa đặt được. */
  quoteId: string | null
  items: CartItem[]
  subtotal: number
  discountTotal: number
  shippingFee: number | null
  grandTotal: number | null
  /** Mức tiền hàng được miễn phí giao; `null` = không có. */
  freeShippingFrom: number | null
  readyToCheckout: boolean
  paymentMethods: PaymentMethod[]
}

/** Thông tin khách nhập ở form đặt hàng. */
export type CheckoutValues = {
  recipientName: string
  phone: string
  addressLine: string
  ward: string
  province: string
  note: string
}

export type CheckoutField = keyof CheckoutValues

export type FieldProblem = "required" | "tooLong" | "invalid"

export type FieldProblems = Partial<Record<CheckoutField, FieldProblem>>

/** Body của `POST /api/orders`. */
export type OrderPayload = Omit<CheckoutValues, "note"> & {
  note: string | null
  quoteId: string
  idempotencyKey: string
  paymentMethod: PaymentMethod
}

/** Lý do chưa đặt được, là khoá của `t.checkout.error`. */
export type PlaceFailure =
  | "invalid"
  | "cartEmpty"
  | "cartNotReady"
  | "quoteChanged"
  | "methodUnavailable"
  | "tooManyOrders"
  | "stalePage"
  /** Không biết đơn đã tạo hay chưa: phải gửi lại đúng yêu cầu cũ. */
  | "unknown"
  /** Chắc chắn chưa tạo đơn, lý do khác. */
  | "failed"

export type PlaceResult =
  | { ok: true; code: string }
  | { ok: false; failure: PlaceFailure; fields: FieldProblems }
