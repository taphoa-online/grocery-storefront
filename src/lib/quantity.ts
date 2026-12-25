/** Giới hạn mỗi món (grocery-backend/docs/api/cart.md). */
export const MIN_QUANTITY = 1
export const MAX_QUANTITY = 99

/** Số khách gõ → số nguyên trong giới hạn, hoặc `null`. Cũng dùng kiểm đầu vào của Server Action nên nhận mọi kiểu. */
export function parseQuantity(raw: unknown): number | null {
  if (typeof raw !== "number" && typeof raw !== "string") return null
  const text = String(raw).trim()
  if (!/^\d{1,3}$/.test(text)) return null
  const value = Number(text)
  return value >= MIN_QUANTITY && value <= MAX_QUANTITY ? value : null
}
