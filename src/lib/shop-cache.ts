/**
 * Thời gian lưu dữ liệu hàng hoá (DESIGN.md Phần 3, câu 1), truyền vào `cacheLife` trong từng hàm `use cache`.
 * Dưới các ngưỡng này (`stale` 30 giây, `expire` 5 phút) Next không dựng tĩnh được và trang mất mã 404.
 */
export const SHOP_CACHE = { stale: 30, revalidate: 60, expire: 300 } as const
