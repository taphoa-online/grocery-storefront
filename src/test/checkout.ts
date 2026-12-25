import type { Checkout } from "@/features/checkout/types"
import { cartOf } from "@/test/cart"

export const QUOTE = "a".repeat(64)

/** Trang thanh toán mẫu cho test: một món, đặt được. */
export function checkoutOf(checkout: Partial<Checkout> = {}): Checkout {
  return {
    quoteId: QUOTE,
    items: cartOf({}).items,
    subtotal: 100,
    discountTotal: 0,
    shippingFee: 20,
    grandTotal: 120,
    freeShippingFrom: null,
    readyToCheckout: true,
    paymentMethods: ["COD", "BANK_TRANSFER"],
    ...checkout,
  }
}

/** Như backend trả khi giỏ trống hoặc có món chưa mua được. */
export const BLOCKED: Partial<Checkout> = {
  quoteId: null,
  shippingFee: null,
  grandTotal: null,
  readyToCheckout: false,
}

export const VALUES = {
  recipientName: "Nguyễn Văn A",
  phone: "0901234567",
  addressLine: "12 Lê Lợi",
  ward: "Phường Bến Thành",
  province: "TP. Hồ Chí Minh",
  note: "",
}
