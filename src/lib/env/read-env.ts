import type { Messages } from "@/locales"

export type AppEnv = {
  /** Gốc backend, vd. "http://localhost:8080". Không có "/" cuối. */
  apiBaseUrl: string
}

const API_BASE_URL = "API_BASE_URL"

/** Chỉ nhận gốc http(s): không đường dẫn, query, mật khẩu trong địa chỉ. */
function parseOrigin(value: string): string | null {
  if (!URL.canParse(value)) return null
  const url = new URL(value)
  const isHttp = url.protocol === "http:" || url.protocol === "https:"
  // `href` của địa chỉ chỉ có gốc đúng bằng origin + "/"; khác đi nghĩa là có thêm thành phần.
  return isHttp && url.href === `${url.origin}/` ? url.origin : null
}

/**
 * Đọc và kiểm biến môi trường: thiếu hoặc sai → ném lỗi nêu tên biến để dừng ngay lúc build / khởi động.
 * Pure: nhận object biến môi trường và bộ câu lỗi qua tham số.
 */
export function readEnv(
  raw: Readonly<Record<string, string | undefined>>,
  messages: Messages["env"]
): AppEnv {
  const value = raw[API_BASE_URL]?.trim()
  if (!value) throw new Error(messages.missing(API_BASE_URL))
  const origin = parseOrigin(value)
  if (origin === null) throw new Error(messages.invalid(API_BASE_URL))
  return { apiBaseUrl: origin }
}
