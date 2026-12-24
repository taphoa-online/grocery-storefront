import { resolveImageSrc } from "@/lib/image-src"

export type GalleryImage = {
  /** `null` → ảnh thay thế. */
  url: string | null
  /** Vị trí hiển thị, từ 1. */
  position: number
}

/**
 * Ảnh cho trang chi tiết: bỏ địa chỉ không hợp lệ và trùng, giữ thứ tự. Không còn ảnh nào → một ảnh thay thế, nên
 * danh sách luôn có ít nhất một phần tử.
 */
export function buildGallery(
  images: readonly string[]
): [GalleryImage, ...GalleryImage[]] {
  const urls = [...new Set(images.filter((url) => resolveImageSrc(url)))]
  const [first, ...rest] = urls.map((url, index) => ({
    url,
    position: index + 1,
  }))
  return first ? [first, ...rest] : [{ url: null, position: 1 }]
}
