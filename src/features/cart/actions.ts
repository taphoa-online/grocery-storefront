"use server"

import {
  addCartItem,
  fetchCart,
  removeCartItem,
  updateCartItem,
  type CartResponse,
} from "@/features/cart/api/cart-api"
import { readCartToken, saveCartToken } from "@/features/cart/api/cart-session"
import {
  INVALID_INPUT_FAILURE,
  toCartFailure,
} from "@/features/cart/lib/cart-failure"
import type { CartResult } from "@/features/cart/types"
import { api } from "@/lib/api"
import { getErrorDigest } from "@/lib/error-digest"
import { parseQuantity } from "@/lib/quantity"
import { parseSlug } from "@/lib/slug"
import { parseUuid } from "@/lib/uuid"

const INVALID_INPUT: CartResult = {
  ok: false,
  failure: INVALID_INPUT_FAILURE,
  cart: null,
}

/** Gọi API kèm mã giỏ trong cookie, đặt lại cookie; lỗi thì trả về kèm giỏ hiện tại. */
async function run(
  change: (token: string | null) => Promise<CartResponse>
): Promise<CartResult> {
  const token = await readCartToken()
  let response: CartResponse
  try {
    response = await change(token)
  } catch (error) {
    const failure = toCartFailure(error)
    if (failure.outcomeUnknown) {
      console.error("Cart change failed:", failure.code, getErrorDigest(error))
      return { ok: false, failure, cart: null }
    }
    const cart = await fetchCart(api, token).catch(() => null)
    return { ok: false, failure, cart }
  }
  await saveCartToken(response)
  return { ok: true, cart: response.cart }
}

// Đầu vào của Server Action đến từ trình duyệt nên kiểu khai báo không được bảo đảm lúc chạy: kiểm lại hết.

export async function addToCart(input: {
  slug: string
  quantity: number
  idempotencyKey: string
}): Promise<CartResult> {
  const productSlug = parseSlug(input?.slug)
  const quantity = parseQuantity(input?.quantity)
  const idempotencyKey = parseUuid(input?.idempotencyKey)
  if (!productSlug || !quantity || !idempotencyKey) return INVALID_INPUT
  const body = { productSlug, quantity, idempotencyKey }
  return run((token) => addCartItem(api, token, body))
}

export async function changeQuantity(
  rawSlug: string,
  rawQuantity: number
): Promise<CartResult> {
  const slug = parseSlug(rawSlug)
  const quantity = parseQuantity(rawQuantity)
  if (!slug || !quantity) return INVALID_INPUT
  return run((token) => updateCartItem(api, token, slug, quantity))
}

export async function removeFromCart(rawSlug: string): Promise<CartResult> {
  const slug = parseSlug(rawSlug)
  if (!slug) return INVALID_INPUT
  return run((token) => removeCartItem(api, token, slug))
}
