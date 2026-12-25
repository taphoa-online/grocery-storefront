/** Mọi đường dẫn của trang bán hàng tạo ở đây (DESIGN.md Phần 3, câu 8). */
export const HOME_HREF = "/"
export const CART_HREF = "/gio-hang"
/** Không phải trang: trả số món dạng JSON cho đầu trang. */
export const CART_ITEM_COUNT_HREF = "/gio-hang/so-mon"

export const CHECKOUT_HREF = "/thanh-toan"

/** Trang tra cứu đơn. Cũng là `Path` của cookie nhớ đơn. */
export const ORDERS_HREF = "/don-hang"

export function orderHref(code: string): string {
  return `${ORDERS_HREF}/${encodeURIComponent(code)}`
}

/** Trang 1 không kèm số trang. */
export function categoryHref(slug: string, page = 1): string {
  const base = `/danh-muc/${encodeURIComponent(slug)}`
  return page > 1 ? `${base}/trang/${page}` : base
}

export function productHref(slug: string): string {
  return `/san-pham/${encodeURIComponent(slug)}`
}
