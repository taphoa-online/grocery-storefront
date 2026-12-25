import type { Checkout } from "@/features/checkout/types"

export type ReadyCheckout = Checkout & {
  quoteId: string
  shippingFee: number
  grandTotal: number
}

/** Bảng giá đặt được, hoặc `null` khi giỏ trống hay có món chưa mua được. */
export function toReadyCheckout(checkout: Checkout): ReadyCheckout | null {
  const { readyToCheckout, quoteId, shippingFee, grandTotal } = checkout
  return readyToCheckout &&
    quoteId !== null &&
    shippingFee !== null &&
    grandTotal !== null
    ? { ...checkout, quoteId, shippingFee, grandTotal }
    : null
}

/** Cần mua thêm bao nhiêu để được miễn phí giao. Không có mức miễn phí hoặc đã miễn phí → `null`. */
export function freeShippingGap({
  subtotal,
  shippingFee,
  freeShippingFrom,
}: Pick<Checkout, "subtotal" | "shippingFee" | "freeShippingFrom">):
  number | null {
  if (!shippingFee || freeShippingFrom === null) return null
  const gap = freeShippingFrom - subtotal
  return gap > 0 ? gap : null
}
