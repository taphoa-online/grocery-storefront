/** Đường ảnh trong hợp đồng API: "/api/images/<tên tệp>", tên chỉ gồm chữ, số, "-", "_" và dấu chấm ở giữa. */
const IMAGE_PATH = /^\/api\/images\/[\w-]+(?:\.[\w-]+)*$/

/**
 * Đường ảnh API trả → `src` cho next/image. Thiếu hoặc không đúng dạng (`//host`, `javascript:`, có query…) →
 * `null` để hiện ảnh thay thế: next/image ném lỗi làm hỏng cả trang khi gặp địa chỉ chưa cho phép.
 */
export function resolveImageSrc(url: string | null | undefined): string | null {
  return url && IMAGE_PATH.test(url) ? url : null
}
