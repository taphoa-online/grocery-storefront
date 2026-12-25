"use server"

import { refresh } from "next/cache"

import { readCartToken } from "@/features/cart/api/cart-session"
import { postOrder } from "@/features/checkout/api/checkout-api"
import { parseOrderPayload } from "@/features/checkout/lib/order-payload"
import {
  needsFreshCheckout,
  toPlaceFailure,
} from "@/features/checkout/lib/place-failure"
import { toFieldProblems } from "@/features/checkout/lib/validate-checkout"
import type { OrderPayload, PlaceResult } from "@/features/checkout/types"
import { rememberOrder } from "@/features/orders/api/order-session"
import type { Order } from "@/features/orders/types"
import { api } from "@/lib/api"
import { ApiError } from "@/lib/api/api-error"
import { getErrorDigest } from "@/lib/error-digest"

export async function placeOrder(input: OrderPayload): Promise<PlaceResult> {
  const parsed = parseOrderPayload(input)
  if (!parsed.ok)
    return { ok: false, failure: "invalid", fields: parsed.problems }
  const { payload } = parsed
  const token = await readCartToken()
  let order: Order
  try {
    order = await postOrder(api, token, payload)
  } catch (error) {
    const failure = toPlaceFailure(error)
    // Chỉ mã tra cứu: không ghi tên, số điện thoại, địa chỉ vào log.
    if (failure === "unknown" || failure === "failed")
      console.error("Place order failed:", failure, getErrorDigest(error))
    if (needsFreshCheckout(failure)) refresh()
    const errors = error instanceof ApiError ? error.errors : []
    return { ok: false, failure, fields: toFieldProblems(errors) }
  }
  await rememberOrder(order.code, payload.phone)
  return { ok: true, code: order.code }
}
