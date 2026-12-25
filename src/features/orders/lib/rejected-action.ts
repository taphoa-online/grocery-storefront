import { unstable_isUnrecognizedActionError } from "next/navigation"

import type { OrderFailure } from "@/features/orders/types"

/** Server Action bị từ chối (không có kết quả): trang mở từ trước bản phát hành mới, hoặc mất mạng. */
export function rejectedAction(error: unknown): OrderFailure {
  return unstable_isUnrecognizedActionError(error) ? "stalePage" : "failed"
}
