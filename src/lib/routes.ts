/** Mọi đường dẫn của trang bán hàng tạo ở đây (DESIGN.md Phần 3, câu 8). */
export const HOME_HREF = "/"

/** Trang 1 không kèm số trang. */
export function categoryHref(slug: string, page = 1): string {
  const base = `/danh-muc/${encodeURIComponent(slug)}`
  return page > 1 ? `${base}/trang/${page}` : base
}

export function productHref(slug: string): string {
  return `/san-pham/${encodeURIComponent(slug)}`
}
