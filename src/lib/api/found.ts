import { isNotFound } from "@/lib/api/problem"

export type Found<T> = { ok: true; data: T } | { ok: false }

/**
 * "Không tồn tại" thành giá trị trả về (lưu cache được, trang gọi `notFound()`); mọi lỗi khác vẫn ném để không bị
 * lưu vào cache.
 */
export async function toFound<T>(request: Promise<T>): Promise<Found<T>> {
  try {
    return { ok: true, data: await request }
  } catch (error) {
    if (isNotFound(error)) return { ok: false }
    throw error
  }
}
