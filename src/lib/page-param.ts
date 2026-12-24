/** Giới hạn `page` của backend. */
const MAX_PAGE = 100_000

export type PageParam =
  | { kind: "page"; page: number }
  /** Trang 1 có địa chỉ riêng không kèm số trang → chuyển hướng, tránh hai địa chỉ cùng nội dung. */
  | { kind: "first" }
  | { kind: "invalid" }

/** Đoạn `<số>` trong "/trang/<số>". Chỉ nhận một cách viết cho mỗi trang ("02", "+2" là sai). */
export function parsePageParam(raw: string): PageParam {
  if (raw === "1") return { kind: "first" }
  if (!/^[1-9]\d{0,5}$/.test(raw)) return { kind: "invalid" }
  const page = Number(raw)
  return page <= MAX_PAGE ? { kind: "page", page } : { kind: "invalid" }
}
