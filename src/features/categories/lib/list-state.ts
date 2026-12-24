export type ListState = "list" | "empty" | "not-found"

/** API trả danh sách rỗng cả khi danh mục chưa có hàng lẫn khi vượt trang cuối; chỉ trường hợp sau là 404. */
export function resolveListState(page: number, itemCount: number): ListState {
  if (itemCount > 0) return "list"
  return page === 1 ? "empty" : "not-found"
}
