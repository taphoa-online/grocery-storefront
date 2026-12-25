import "server-only"

import { cookies } from "next/headers"

import { orderCookie } from "@/features/orders/lib/order-cookie"
import { normalizePhone } from "@/lib/phone"

const SECURE = process.env.NODE_ENV === "production"

/** Số điện thoại của đơn mà máy này còn nhớ, hoặc `null`. */
export async function readOrderPhone(code: string): Promise<string | null> {
  const { name } = orderCookie(code, SECURE)
  return normalizePhone((await cookies()).get(name)?.value)
}

/** Chỉ gọi được trong Server Action. */
export async function rememberOrder(
  code: string,
  phone: string
): Promise<void> {
  const { name, options } = orderCookie(code, SECURE)
  ;(await cookies()).set(name, phone, options)
}
