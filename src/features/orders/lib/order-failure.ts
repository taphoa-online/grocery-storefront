import type { OrderFailure } from "@/features/orders/types"
import { ApiError } from "@/lib/api/api-error"

/** Lỗi tra cứu, huỷ đơn → lý do cho giao diện. Mọi lỗi không rõ là `failed`: hai thao tác này gửi lại đều an toàn. */
export function toOrderFailure(error: unknown): OrderFailure {
  switch (error instanceof ApiError ? error.code : null) {
    case "ORDER_NOT_FOUND":
      return "notFound"
    case "ORDER_CANNOT_CANCEL":
      return "cannotCancel"
    case "VALIDATION_FAILED":
      return "invalid"
    default:
      return "failed"
  }
}
