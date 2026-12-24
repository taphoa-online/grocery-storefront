export type QueryParams = Readonly<
  Record<string, string | number | boolean | null | undefined>
>

/**
 * Ghép địa chỉ API từ từng đoạn đường dẫn. Mỗi đoạn được mã hoá riêng nên slug lạ (có `/`, `?`, `//host`) không đổi
 * được đích của request. Đoạn rỗng, "." và ".." bị từ chối vì URL tự rút gọn chúng thành đường dẫn khác.
 */
export function buildApiUrl(
  baseUrl: string,
  segments: readonly string[],
  params: QueryParams = {}
): string {
  if (segments.some((s) => s === "" || s === "." || s === ".."))
    throw new RangeError(`Invalid API path: ${JSON.stringify(segments)}`)
  const query = new URLSearchParams()
  for (const [key, value] of Object.entries(params))
    if (value !== null && value !== undefined) query.set(key, String(value))
  const path = segments.map(encodeURIComponent).join("/")
  return `${baseUrl}/${path}${query.size > 0 ? `?${query}` : ""}`
}
