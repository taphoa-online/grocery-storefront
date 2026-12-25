/** Hợp đồng: grocery-backend/docs/api/orders.md. */
export type OrderStatus =
  "PENDING" | "CONFIRMED" | "SHIPPING" | "COMPLETED" | "CANCELLED"

export type PaymentMethod = "COD" | "BANK_TRANSFER"

export type PaymentStatus = "PENDING" | "SUCCEEDED" | "FAILED" | "REFUNDED"

export type OrderEvent =
  | "PLACED"
  | "CONFIRMED"
  | "PAYMENT_RECEIVED"
  | "SHIPPED"
  | "COMPLETED"
  | "CANCELLED"
  | "REFUNDED"

/** Tên, đơn vị, giá là của lúc đặt. */
export type OrderItem = {
  /** `null` khi sản phẩm không còn bán. */
  slug: string | null
  name: string
  unit: string
  imageUrl: string | null
  unitPrice: number
  quantity: number
  lineTotal: number
}

export type BankTransfer = {
  bankName: string
  accountNumber: string
  accountName: string
  amount: number
  /** Nội dung chuyển khoản. */
  content: string
  /** Chuỗi VietQR. */
  qrPayload: string
  dueAt: string
}

export type Order = {
  code: string
  status: OrderStatus
  paymentMethod: PaymentMethod
  paymentStatus: PaymentStatus
  canCancel: boolean
  recipientName: string
  phone: string
  addressLine: string
  ward: string
  province: string
  note: string | null
  items: OrderItem[]
  subtotal: number
  discountTotal: number
  shippingFee: number
  grandTotal: number
  /** Chỉ có khi còn chờ chuyển khoản. */
  bankTransfer: BankTransfer | null
  history: { event: OrderEvent; at: string }[]
  createdAt: string
}

/** Lý do thao tác với đơn không thành, là khoá của `t.order.error`. */
export type OrderFailure =
  "invalid" | "notFound" | "cannotCancel" | "stalePage" | "failed"
