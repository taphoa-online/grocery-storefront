import { validateCheckout } from "@/features/checkout/lib/validate-checkout"
import type { CheckoutValues, OrderPayload } from "@/features/checkout/types"
import type { PaymentMethod } from "@/features/orders/types"
import { parseUuid } from "@/lib/uuid"

const QUOTE_ID = /^[0-9a-f]{64}$/

const METHODS: readonly PaymentMethod[] = ["COD", "BANK_TRANSFER"]

/** `values` đã qua `validateCheckout`. */
export function buildOrderPayload(
  values: CheckoutValues,
  order: {
    quoteId: string
    idempotencyKey: string
    paymentMethod: PaymentMethod
  }
): OrderPayload {
  return { ...values, ...order, note: values.note || null }
}

/** Kiểm lại body mà trình duyệt gửi tới Server Action. Chỉ giữ các trường đã biết. */
export function parseOrderPayload(
  input: Partial<Record<keyof OrderPayload, unknown>> | null | undefined
):
  | { ok: true; payload: OrderPayload }
  | Extract<ReturnType<typeof validateCheckout>, { ok: false }> {
  const parsed = validateCheckout(input)
  if (!parsed.ok) return parsed
  const quoteId = input?.quoteId
  const paymentMethod = METHODS.find((item) => item === input?.paymentMethod)
  const idempotencyKey = parseUuid(input?.idempotencyKey)
  if (
    typeof quoteId !== "string" ||
    !QUOTE_ID.test(quoteId) ||
    !idempotencyKey ||
    !paymentMethod
  )
    return { ok: false, problems: {} }
  const order = { quoteId, idempotencyKey, paymentMethod }
  return { ok: true, payload: buildOrderPayload(parsed.value, order) }
}

/** Cách thanh toán khách chọn; không còn dùng được thì về cách đầu tiên backend cho phép (COD đứng đầu). */
export function resolvePaymentMethod(
  chosen: PaymentMethod,
  available: readonly PaymentMethod[]
): PaymentMethod {
  return available.includes(chosen) ? chosen : (available[0] ?? chosen)
}
