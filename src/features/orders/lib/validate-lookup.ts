import { parseOrderCode } from "@/features/orders/lib/order-code"
import { normalizePhone } from "@/lib/phone"

export type LookupInput = { code: string; phone: string }

/** Kiểm form tra cứu. Dùng cả ở trình duyệt (báo theo ô) lẫn trong Server Action (đầu vào không tin được). */
export function validateLookup(
  input: Partial<Record<keyof LookupInput, unknown>> | null | undefined
):
  | { ok: true; value: LookupInput }
  | { ok: false; invalid: (keyof LookupInput)[] } {
  const code = parseOrderCode(input?.code)
  const phone = normalizePhone(input?.phone)
  if (code && phone) return { ok: true, value: { code, phone } }
  const invalid: (keyof LookupInput)[] = []
  if (!code) invalid.push("code")
  if (!phone) invalid.push("phone")
  return { ok: false, invalid }
}
