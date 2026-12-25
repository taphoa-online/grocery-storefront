/** Mã lỗi tự đặt khi không có body problem+json từ backend. Cùng tên với grocery-cms. */
export const CLIENT_ERROR_CODES = {
  network: "NETWORK_ERROR",
  timeout: "TIMEOUT",
  unexpectedResponse: "UNEXPECTED_RESPONSE",
  unknown: "UNKNOWN",
} as const

/** Một phần tử `errors[]` của backend. `params` mang giới hạn, vd. `{ max: 3 }`. */
export type FieldError = {
  field: string
  reason: string
  params: Readonly<Record<string, unknown>>
}

export type ApiErrorInfo = {
  /** HTTP status; 0 khi không nhận được phản hồi (mất mạng, quá thời gian chờ). */
  status: number
  /** Mã ổn định để rẽ nhánh (backend hoặc CLIENT_ERROR_CODES). */
  code: string
  /** Mã tra cứu log. */
  traceId: string | null
  /** Lỗi theo ô. Không có → `[]`. */
  errors?: readonly FieldError[]
}

/** Mọi lỗi gọi API đều được đổi thành ApiError. */
export class ApiError extends Error {
  readonly status: number
  readonly code: string
  readonly traceId: string | null
  /** Chỉ đọc được ở nơi bắt lỗi trên server: qua `use cache` hoặc xuống trình duyệt thì mất. */
  readonly errors: readonly FieldError[]
  /**
   * Next giữ lại `digest` có sẵn khi chuyển lỗi xuống trình duyệt hoặc qua `use cache`, còn `code`, `status`,
   * `message` thì mất ở production. Nhờ vậy trang lỗi hiện đúng traceId của backend.
   */
  declare readonly digest?: string

  constructor(info: ApiErrorInfo, options?: ErrorOptions) {
    super(`${info.status} ${info.code}`, options)
    this.name = "ApiError"
    this.status = info.status
    this.code = info.code
    this.traceId = info.traceId
    this.errors = info.errors ?? []
    if (info.traceId) Object.assign(this, { digest: info.traceId })
  }
}
