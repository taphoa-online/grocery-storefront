import type { CartFailure } from "@/features/cart/types"
import { ApiError, CLIENT_ERROR_CODES } from "@/lib/api/api-error"
import { isOutcomeUnknown } from "@/lib/api/problem"

/** Lỗi gọi API → phần tối thiểu mà giao diện cần. */
export function toCartFailure(error: unknown): CartFailure {
  if (!(error instanceof ApiError)) return UNKNOWN_FAILURE
  const max = error.errors.find((e) => e.reason === "MAX")?.params.max
  return {
    code: error.code,
    max:
      error.code === "CART_STOCK_INSUFFICIENT" && typeof max === "number"
        ? max
        : null,
    outcomeUnknown: isOutcomeUnknown(error),
  }
}

/** Không nhận được kết quả của Server Action: mất mạng, máy chủ Next lỗi. */
export const UNKNOWN_FAILURE: CartFailure = {
  code: CLIENT_ERROR_CODES.unknown,
  max: null,
  outcomeUnknown: true,
}

/** Trang mở từ trước bản phát hành mới: máy chủ không còn nhận Server Action cũ, phải tải lại trang. */
export const STALE_PAGE = "STALE_PAGE"
export const STALE_PAGE_FAILURE: CartFailure = {
  code: STALE_PAGE,
  max: null,
  outcomeUnknown: false,
}

/** Đầu vào của Server Action sai dạng; giao diện bình thường không gửi được giá trị như vậy. */
export const INVALID_INPUT_FAILURE: CartFailure = {
  code: "VALIDATION_FAILED",
  max: null,
  outcomeUnknown: false,
}
