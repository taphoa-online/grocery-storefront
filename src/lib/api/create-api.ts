import { ApiError, CLIENT_ERROR_CODES } from "@/lib/api/api-error"
import { buildApiUrl, type QueryParams } from "@/lib/api/build-api-url"
import { parseProblem, toTransportErrorInfo } from "@/lib/api/problem"

export type ApiOptions = {
  baseUrl: string
  /** Mili-giây, tính cả lúc đọc body. Quá thời gian → ApiError code TIMEOUT. */
  timeoutMs?: number
  generateRequestId?: () => string
}

export const DEFAULT_TIMEOUT_MS = 10_000

/** Body JSON; không phải JSON → `undefined`. Đứt kết nối, quá giờ giữa chừng vẫn ném lỗi. */
async function readJson(response: Response): Promise<unknown> {
  const text = await response.text()
  try {
    return JSON.parse(text)
  } catch {
    return undefined
  }
}

export type ApiRequest = {
  method?: "GET" | "POST" | "PUT" | "DELETE"
  segments: readonly string[]
  params?: QueryParams
  /** Gửi dạng JSON. */
  body?: unknown
  headers?: Readonly<Record<string, string>>
}

export type ApiResponse<T> = { data: T; headers: Headers }

/** Gọi API trả dữ liệu có kiểu; mọi lỗi là ApiError. Không log header/body, không tự gửi lại. */
export function createApi({
  baseUrl,
  timeoutMs = DEFAULT_TIMEOUT_MS,
  generateRequestId = () => crypto.randomUUID(),
}: ApiOptions) {
  /** Dùng khi cần ghi dữ liệu, gửi header riêng hoặc đọc header trả về. */
  async function request<T>({
    method = "GET",
    segments,
    params,
    body,
    headers,
  }: ApiRequest): Promise<ApiResponse<T>> {
    const url = buildApiUrl(baseUrl, segments, params)
    const requestId = generateRequestId()
    let response: Response
    let data: unknown
    try {
      response = await fetch(url, {
        method,
        headers: {
          ...headers,
          Accept: "application/json, application/problem+json",
          ...(body !== undefined && { "Content-Type": "application/json" }),
          // Backend dùng lại mã này làm traceId: log hai bên khớp nhau kể cả khi không có phản hồi.
          "X-Request-Id": requestId,
        },
        body: body === undefined ? undefined : JSON.stringify(body),
        signal: AbortSignal.timeout(timeoutMs),
      })
      data = await readJson(response)
    } catch (cause) {
      throw new ApiError(toTransportErrorInfo(cause, requestId), { cause })
    }
    if (!response.ok)
      throw new ApiError(parseProblem(response.status, data, requestId))
    if (data === undefined)
      throw new ApiError({
        status: response.status,
        code: CLIENT_ERROR_CODES.unexpectedResponse,
        traceId: requestId,
      })
    return { data: data as T, headers: response.headers }
  }

  return {
    request,
    /** Đọc dữ liệu công khai, trả thẳng body. */
    async get<T>(
      segments: readonly string[],
      params?: QueryParams
    ): Promise<T> {
      return (await request<T>({ segments, params })).data
    },
  }
}

export type Api = ReturnType<typeof createApi>
