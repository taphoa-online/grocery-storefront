/** Cùng quy tắc với backend (OrderCode.java): không có 0, 1, I, L, O để khỏi đọc nhầm. */
const ORDER_CODE = /^DH[2-9A-HJKMNP-Z]{8}$/

/** Mã đơn khách gõ hoặc trên đường dẫn → mã chuẩn, hoặc `null`. Không phân biệt hoa thường, bỏ khoảng trắng. */
export function parseOrderCode(raw: unknown): string | null {
  if (typeof raw !== "string") return null
  const code = raw.replace(/[\s\p{Z}]+/gu, "").toUpperCase()
  return ORDER_CODE.test(code) ? code : null
}
