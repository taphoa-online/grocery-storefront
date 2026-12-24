import {
  ApiError,
  CLIENT_ERROR_CODES,
  type ApiErrorInfo,
} from "@/lib/api/api-error"

/** Dạng traceId của backend (TraceIdPolicy). Giá trị khác không được đưa vào `digest`, nơi Next có mã riêng. */
const TRACE_ID = /^[\w-]{1,64}$/

function traceIdOrNull(value: unknown): string | null {
  return typeof value === "string" && TRACE_ID.test(value) ? value : null
}

/**
 * Body lỗi (RFC 9457 + `code`, `traceId` của backend) → ApiErrorInfo. `data` không phải object có `code` dạng chuỗi
 * (HTML của proxy, body rỗng…) → UNEXPECTED_RESPONSE. `requestId`: mã đã gửi, dùng khi body không có traceId.
 */
export function parseProblem(
  status: number,
  data: unknown,
  requestId: string
): ApiErrorInfo {
  const body: Record<string, unknown> =
    typeof data === "object" && data !== null ? { ...data } : {}
  const hasCode = typeof body.code === "string" && body.code !== ""
  return {
    status,
    code: hasCode
      ? (body.code as string)
      : CLIENT_ERROR_CODES.unexpectedResponse,
    traceId: traceIdOrNull(body.traceId) ?? requestId,
  }
}

/** Lỗi `fetch` ném ra khi không có phản hồi trọn vẹn → ApiErrorInfo. */
export function toTransportErrorInfo(
  cause: unknown,
  requestId: string
): ApiErrorInfo {
  // So theo `name`: lỗi của AbortSignal.timeout là DOMException, không phải lúc nào cũng cùng lớp Error.
  const name =
    typeof cause === "object" && cause !== null && "name" in cause
      ? cause.name
      : null
  const code =
    name === "TimeoutError"
      ? CLIENT_ERROR_CODES.timeout
      : name === "TypeError"
        ? CLIENT_ERROR_CODES.network
        : CLIENT_ERROR_CODES.unknown
  return { status: 0, code, traceId: requestId }
}

const NOT_FOUND_CODES = new Set(["PRODUCT_NOT_FOUND", "CATEGORY_NOT_FOUND"])

/**
 * Nội dung thật sự không tồn tại với khách → trang 404. 404 khác (sai địa chỉ API, trang HTML của proxy) là sự cố,
 * không được coi là "không tìm thấy", nếu không cả cửa hàng sẽ biến mất khỏi công cụ tìm kiếm khi cấu hình sai.
 */
export function isNotFound(error: unknown): boolean {
  return (
    error instanceof ApiError &&
    error.status === 404 &&
    NOT_FOUND_CODES.has(error.code)
  )
}
