import type {
  CheckoutField,
  CheckoutValues,
  FieldProblem,
  FieldProblems,
} from "@/features/checkout/types"
import type { FieldError } from "@/lib/api/api-error"
import { normalizePhone } from "@/lib/phone"

/** Độ dài tối đa (orders.md). */
export const FIELD_MAX = {
  recipientName: 100,
  addressLine: 200,
  ward: 100,
  province: 100,
  note: 500,
} as const

/** Đúng thứ tự trên form, để focus ô sai đầu tiên. */
export const CHECKOUT_FIELDS = [
  "recipientName",
  "phone",
  "addressLine",
  "ward",
  "province",
  "note",
] as const satisfies readonly CheckoutField[]

/** Ký tự điều khiển và nửa ký tự Unicode lẻ, backend không nhận. Khoảng trắng đã xử lý trước. */
const FORBIDDEN = /[\p{Cc}\p{Cs}]/u
const FORBIDDEN_MULTILINE = /[^\P{Cc}\r\n\t]|\p{Cs}/u

function cleanText(raw: unknown, multiline: boolean): string {
  if (typeof raw !== "string") return ""
  const text = raw.normalize("NFC")
  return (multiline ? text : text.replace(/[\s\p{Z}]+/gu, " ")).trim()
}

/**
 * Kiểm và chuẩn hoá thông tin nhận hàng. Dùng cả ở trình duyệt (báo theo ô) lẫn trong Server Action (đầu vào không tin
 * được).
 */
export function validateCheckout(
  input: Partial<Record<CheckoutField, unknown>> | null | undefined
):
  { ok: true; value: CheckoutValues } | { ok: false; problems: FieldProblems } {
  const value = {} as CheckoutValues
  const problems: FieldProblems = {}
  for (const field of CHECKOUT_FIELDS) {
    const raw = input?.[field]
    const text = cleanText(raw, field === "note")
    value[field] = text
    if (field === "phone") {
      const phone = normalizePhone(raw)
      if (phone) value.phone = phone
      else problems.phone = text ? "invalid" : "required"
    } else if (!text && field !== "note") problems[field] = "required"
    else if (text.length > FIELD_MAX[field]) problems[field] = "tooLong"
    else if ((field === "note" ? FORBIDDEN_MULTILINE : FORBIDDEN).test(text))
      problems[field] = "invalid"
  }
  return Object.keys(problems).length > 0
    ? { ok: false, problems }
    : { ok: true, value }
}

const REASONS: Readonly<Record<string, FieldProblem>> = {
  REQUIRED: "required",
  TOO_LONG: "tooLong",
}

/** `errors[]` của backend → lỗi theo ô. Trường không có trên form thì bỏ. */
export function toFieldProblems(errors: readonly FieldError[]): FieldProblems {
  const problems: FieldProblems = {}
  for (const field of CHECKOUT_FIELDS) {
    const error = errors.find((item) => item.field === field)
    if (error) problems[field] = REASONS[error.reason] ?? "invalid"
  }
  return problems
}

export function firstProblem(problems: FieldProblems): CheckoutField | null {
  return CHECKOUT_FIELDS.find((field) => problems[field]) ?? null
}
