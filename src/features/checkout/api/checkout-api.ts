import { cartHeaders } from "@/features/cart/api/cart-api"
import type { Checkout, OrderPayload } from "@/features/checkout/types"
import type { Order } from "@/features/orders/types"
import type { Api } from "@/lib/api/create-api"

export async function fetchCheckout(
  api: Api,
  token: string | null
): Promise<Checkout> {
  const { data } = await api.request<Checkout>({
    segments: ["api", "checkout"],
    headers: cartHeaders(token),
  })
  return data
}

/** Gửi lại cùng `idempotencyKey` thì nhận lại đơn đã tạo, không tạo đơn thứ hai. */
export async function postOrder(
  api: Api,
  token: string | null,
  body: OrderPayload
): Promise<Order> {
  const { data } = await api.request<Order>({
    method: "POST",
    segments: ["api", "orders"],
    body,
    headers: cartHeaders(token),
  })
  return data
}
