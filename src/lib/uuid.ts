const UUID = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i

/** Khoá chống gửi trùng do trình duyệt sinh → UUID, hoặc `null`. */
export function parseUuid(raw: unknown): string | null {
  return typeof raw === "string" && UUID.test(raw) ? raw : null
}
