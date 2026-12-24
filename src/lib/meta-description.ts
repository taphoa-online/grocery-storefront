/** Công cụ tìm kiếm thường chỉ hiện khoảng 160 ký tự. */
const MAX_LENGTH = 160

/** Mô tả từ API → thẻ meta description: một dòng, cắt ở ranh giới từ. Không có gì để hiện → `undefined`. */
export function buildMetaDescription(
  raw: string | null | undefined
): string | undefined {
  const text = raw?.replace(/\s+/g, " ").trim()
  if (!text) return undefined
  const chars = Array.from(text)
  if (chars.length <= MAX_LENGTH) return text
  const cut = chars.slice(0, MAX_LENGTH - 1).join("")
  const lastSpace = cut.lastIndexOf(" ")
  return `${lastSpace > 0 ? cut.slice(0, lastSpace) : cut}…`
}
