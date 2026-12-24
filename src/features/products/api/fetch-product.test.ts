import { http, HttpResponse } from "msw"
import { describe, expect, it } from "vitest"

import { fetchProduct } from "@/features/products/api/fetch-product"
import { createApi } from "@/lib/api/create-api"
import { API, server } from "@/test/msw-server"

const api = createApi({ baseUrl: API })
const URL_BIA = `${API}/api/products/bia`

describe("fetchProduct", () => {
  it("200 → ok", async () => {
    server.use(http.get(URL_BIA, () => HttpResponse.json({ slug: "bia" })))
    expect(await fetchProduct(api, "bia")).toEqual({
      ok: true,
      data: { slug: "bia" },
    })
  })

  it("404 PRODUCT_NOT_FOUND → trả về, không ném", async () => {
    const body = { code: "PRODUCT_NOT_FOUND" }
    server.use(
      http.get(URL_BIA, () => HttpResponse.json(body, { status: 404 }))
    )
    expect(await fetchProduct(api, "bia")).toEqual({ ok: false })
  })

  it("503 → ném để không lưu cache", async () => {
    const body = { code: "INTERNAL_ERROR" }
    server.use(
      http.get(URL_BIA, () => HttpResponse.json(body, { status: 503 }))
    )
    await expect(fetchProduct(api, "bia")).rejects.toMatchObject({
      status: 503,
    })
  })
})
