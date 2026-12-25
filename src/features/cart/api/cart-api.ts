import { parseCartToken } from "@/features/cart/lib/cart-cookie"
import type { Cart } from "@/features/cart/types"
import type { Api, ApiRequest } from "@/lib/api/create-api"

const CART_TOKEN_HEADER = "X-Cart-Token"

export function cartHeaders(token: string | null): Record<string, string> {
  return token ? { [CART_TOKEN_HEADER]: token } : {}
}

/** `token`: mã giỏ mới khi backend vừa tạo giỏ, không thì mã đã gửi. */
export type CartResponse = { cart: Cart; token: string | null }

async function send(
  api: Api,
  token: string | null,
  request: ApiRequest
): Promise<CartResponse> {
  const { data, headers } = await api.request<Cart>({
    ...request,
    headers: cartHeaders(token),
  })
  return {
    cart: data,
    token: parseCartToken(headers.get(CART_TOKEN_HEADER)) ?? token,
  }
}

export async function fetchCart(api: Api, token: string | null): Promise<Cart> {
  return (await send(api, token, { segments: ["api", "cart"] })).cart
}

export function addCartItem(
  api: Api,
  token: string | null,
  body: { productSlug: string; quantity: number; idempotencyKey: string }
): Promise<CartResponse> {
  return send(api, token, {
    method: "POST",
    segments: ["api", "cart", "items"],
    body,
  })
}

export function updateCartItem(
  api: Api,
  token: string | null,
  slug: string,
  quantity: number
): Promise<CartResponse> {
  return send(api, token, {
    method: "PUT",
    segments: ["api", "cart", "items", slug],
    body: { quantity },
  })
}

export function removeCartItem(
  api: Api,
  token: string | null,
  slug: string
): Promise<CartResponse> {
  return send(api, token, {
    method: "DELETE",
    segments: ["api", "cart", "items", slug],
  })
}
