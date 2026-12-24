/** Lưới sản phẩm 2 / 3 / 4 / 5 cột (DESIGN.md 2.3). */
export const GRID =
  "grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"

/**
 * `oneRow` (mục hàng trang chủ, tối đa 5 sản phẩm): ẩn phần tử thừa để vừa đúng một hàng, riêng điện thoại hai hàng —
 * hiện 4 / 3 / 4 / 5 sản phẩm theo số cột.
 */
export function gridItemClass(index: number, oneRow: boolean): string {
  if (!oneRow || index < 3) return ""
  return index === 3 ? "sm:hidden lg:block" : "hidden xl:block"
}
