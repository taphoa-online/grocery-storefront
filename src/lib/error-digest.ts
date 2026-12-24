/**
 * Mã tra cứu của lỗi tới được error.tsx. Với lỗi API, `digest` là traceId của backend (xem ApiError); với lỗi khác
 * là mã Next tự sinh. Cả hai đều có trong log máy chủ. Không có → `null`.
 */
export function getErrorDigest(error: unknown): string | null {
  if (typeof error !== "object" || error === null) return null
  const digest = "digest" in error ? error.digest : null
  return typeof digest === "string" && digest !== "" ? digest : null
}
