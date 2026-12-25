import "server-only"

import { cookies } from "next/headers"

import type { CartResponse } from "@/features/cart/api/cart-api"
import {
  cartCookieName,
  cartCookieOptions,
  parseCartToken,
} from "@/features/cart/lib/cart-cookie"

const SECURE = process.env.NODE_ENV === "production"
const COOKIE = cartCookieName(SECURE)

export async function readCartToken(): Promise<string | null> {
  return parseCartToken((await cookies()).get(COOKIE)?.value)
}

/** Đặt lại cookie sau mỗi lần sửa giỏ vì hạn giỏ lùi theo. Chỉ gọi được trong Server Action. */
export async function saveCartToken({
  cart,
  token,
}: CartResponse): Promise<void> {
  const options = cartCookieOptions(cart.expiresAt, SECURE)
  if (token && options) (await cookies()).set(COOKIE, token, options)
}
