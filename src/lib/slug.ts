/** Dạng slug backend sinh ra (Slugs.java): chữ thường, số, nối bằng một dấu "-", tối đa 120 ký tự. */
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const MAX_LENGTH = 120

/**
 * Slug trên đường dẫn → slug hợp lệ, hoặc `null` để trang trả 404 mà không gọi API. Slug giữ chỗ lúc build
 * (`PLACEHOLDER`) cũng không hợp lệ nên build không cần backend. Cũng dùng kiểm đầu vào của Server Action nên nhận mọi
 * kiểu.
 */
export function parseSlug(raw: unknown): string | null {
  return typeof raw === "string" && raw.length <= MAX_LENGTH && SLUG.test(raw)
    ? raw
    : null
}

/**
 * Giá trị cho `generateStaticParams`: `ensureStatic = "navigation"` bắt buộc có ít nhất một, còn danh sách thật chỉ
 * biết khi chạy.
 */
export const PLACEHOLDER = "_"
