import { delay, http, HttpResponse } from "msw"
import { describe, expect, it } from "vitest"

import { createApi } from "@/lib/api/create-api"
import { API, server } from "@/test/msw-server"

const api = createApi({ baseUrl: API, generateRequestId: () => "req-1" })
const URL_CATEGORIES = `${API}/api/categories`
const getCategories = () => api.get(["api", "categories"])

describe("createApi.get", () => {
  it("trả dữ liệu, gửi tham số và X-Request-Id", async () => {
    server.use(
      http.get(URL_CATEGORIES, ({ request }) =>
        HttpResponse.json({
          page: new URL(request.url).searchParams.get("page"),
          id: request.headers.get("X-Request-Id"),
        })
      )
    )
    expect(await api.get(["api", "categories"], { page: 2 })).toEqual({
      page: "2",
      id: "req-1",
    })
  })

  it("problem+json → ApiError có code, traceId của backend", async () => {
    const body = { code: "CATEGORY_NOT_FOUND", traceId: "4f1c" }
    server.use(
      http.get(URL_CATEGORIES, () => HttpResponse.json(body, { status: 404 }))
    )
    await expect(getCategories()).rejects.toMatchObject({
      name: "ApiError",
      status: 404,
      code: "CATEGORY_NOT_FOUND",
      digest: "4f1c",
    })
  })

  it.each([
    [502, "<html>Bad gateway</html>"],
    [200, "<html>Trang đăng nhập wifi</html>"],
    [200, ""],
  ])("%i với body %j → UNEXPECTED_RESPONSE", async (status, body) => {
    server.use(
      http.get(URL_CATEGORIES, () => new HttpResponse(body, { status }))
    )
    await expect(getCategories()).rejects.toMatchObject({
      status,
      code: "UNEXPECTED_RESPONSE",
      traceId: "req-1",
    })
  })

  it("mất mạng → NETWORK_ERROR", async () => {
    server.use(http.get(URL_CATEGORIES, () => HttpResponse.error()))
    await expect(getCategories()).rejects.toMatchObject({
      status: 0,
      code: "NETWORK_ERROR",
      traceId: "req-1",
    })
  })

  it("quá thời gian chờ → TIMEOUT", async () => {
    server.use(
      http.get(URL_CATEGORIES, async () => {
        await delay("infinite")
      })
    )
    const slow = createApi({ baseUrl: API, timeoutMs: 20 })
    await expect(slow.get(["api", "categories"])).rejects.toMatchObject({
      code: "TIMEOUT",
    })
  })
})

describe("createApi.request", () => {
  const URL_ITEM = `${API}/api/cart/items/bia`

  it("PUT: gửi body JSON và header riêng, trả cả header", async () => {
    server.use(
      http.put(URL_ITEM, async ({ request }) =>
        HttpResponse.json(
          {
            body: await request.json(),
            type: request.headers.get("Content-Type"),
            token: request.headers.get("X-Cart-Token"),
          },
          { headers: { "X-Cart-Token": "moi" } }
        )
      )
    )
    const { data, headers } = await api.request({
      method: "PUT",
      segments: ["api", "cart", "items", "bia"],
      body: { quantity: 3 },
      headers: { "X-Cart-Token": "cu" },
    })
    expect(data).toEqual({
      body: { quantity: 3 },
      type: "application/json",
      token: "cu",
    })
    expect(headers.get("X-Cart-Token")).toBe("moi")
  })

  it("DELETE không có body thì không gửi Content-Type", async () => {
    server.use(
      http.delete(URL_ITEM, async ({ request }) =>
        HttpResponse.json([
          await request.text(),
          request.headers.get("Content-Type"),
        ])
      )
    )
    const { data } = await api.request({
      method: "DELETE",
      segments: ["api", "cart", "items", "bia"],
    })
    expect(data).toEqual(["", null])
  })

  it("ApiError giữ errors[]", async () => {
    const errors = [{ field: "quantity", reason: "MAX", params: { max: 3 } }]
    server.use(
      http.put(URL_ITEM, () =>
        HttpResponse.json(
          { code: "CART_STOCK_INSUFFICIENT", errors },
          { status: 422 }
        )
      )
    )
    await expect(
      api.request({
        method: "PUT",
        segments: ["api", "cart", "items", "bia"],
        body: { quantity: 9 },
      })
    ).rejects.toMatchObject({ code: "CART_STOCK_INSUFFICIENT", errors })
  })
})
