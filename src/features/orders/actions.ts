"use server"

import { refresh } from "next/cache"

import { cancelOrder, lookupOrder } from "@/features/orders/api/order-api"
import {
  readOrderPhone,
  rememberOrder,
} from "@/features/orders/api/order-session"
import { parseOrderCode } from "@/features/orders/lib/order-code"
import { toOrderFailure } from "@/features/orders/lib/order-failure"
import {
  validateLookup,
  type LookupInput,
} from "@/features/orders/lib/validate-lookup"
import type { OrderFailure } from "@/features/orders/types"
import { api } from "@/lib/api"
import { getErrorDigest } from "@/lib/error-digest"

function failed(error: unknown): OrderFailure {
  const failure = toOrderFailure(error)
  // Chỉ mã tra cứu: không ghi mã đơn hay số điện thoại vào log.
  if (failure === "failed")
    console.error("Order request failed:", getErrorDigest(error))
  return failure
}

/** Đúng mã và số điện thoại → nhớ đơn trong cookie, trình duyệt mở trang đơn. */
export async function findOrder(
  input: LookupInput
): Promise<{ ok: true; code: string } | { ok: false; failure: OrderFailure }> {
  const parsed = validateLookup(input)
  if (!parsed.ok) return { ok: false, failure: "invalid" }
  const { code, phone } = parsed.value
  try {
    const order = await lookupOrder(api, code, phone)
    if (!order.ok) return { ok: false, failure: "notFound" }
  } catch (error) {
    return { ok: false, failure: failed(error) }
  }
  await rememberOrder(code, phone)
  return { ok: true, code }
}

/** Số điện thoại lấy từ cookie, trình duyệt không gửi. Trả lý do lỗi, `null` khi đã huỷ. */
export async function cancelMyOrder(
  rawCode: string
): Promise<OrderFailure | null> {
  const code = parseOrderCode(rawCode)
  if (!code) return "invalid"
  const phone = await readOrderPhone(code)
  let failure: OrderFailure | null = null
  if (!phone) failure = "notFound"
  else
    try {
      await cancelOrder(api, code, phone)
    } catch (error) {
      failure = failed(error)
    }
  // Đơn vừa đổi (đã huỷ, cửa hàng đã xử lý, hết 24 giờ) → dựng lại trang đơn trong cùng phản hồi.
  if (failure !== "failed") refresh()
  return failure
}
