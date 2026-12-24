import { http, HttpResponse } from "msw"
import { describe, expect, it } from "vitest"

import {
  fetchCategory,
  fetchCategoryProducts,
  fetchCategoryTree,
} from "@/features/categories/api/fetch-categories"
import { createApi } from "@/lib/api/create-api"
import { API, server } from "@/test/msw-server"

const api = createApi({ baseUrl: API })
const problem = (status: number, code: string) =>
  HttpResponse.json({ code, traceId: "4f1c" }, { status })

describe("fetchCategoryTree", () => {
  it("trả cây danh mục", async () => {
    server.use(http.get(`${API}/api/categories`, () => HttpResponse.json([])))
    expect(await fetchCategoryTree(api)).toEqual([])
  })
})

describe("fetchCategory", () => {
  const url = `${API}/api/categories/bia`

  it("200 → ok", async () => {
    server.use(http.get(url, () => HttpResponse.json({ slug: "bia" })))
    expect(await fetchCategory(api, "bia")).toEqual({
      ok: true,
      data: { slug: "bia" },
    })
  })

  it("404 CATEGORY_NOT_FOUND → trả về, không ném", async () => {
    server.use(http.get(url, () => problem(404, "CATEGORY_NOT_FOUND")))
    expect(await fetchCategory(api, "bia")).toEqual({ ok: false })
  })

  it.each([
    [404, "NOT_FOUND"],
    [503, "INTERNAL_ERROR"],
  ])("%i %s → ném để không lưu cache", async (status, code) => {
    server.use(http.get(url, () => problem(status, code)))
    await expect(fetchCategory(api, "bia")).rejects.toMatchObject({ code })
  })
})

describe("fetchCategoryProducts", () => {
  const url = `${API}/api/categories/bia/products`

  it("gửi page và size", async () => {
    server.use(
      http.get(url, ({ request }) =>
        HttpResponse.json({ query: new URL(request.url).search })
      )
    )
    expect(await fetchCategoryProducts(api, "bia", 2, 20)).toEqual({
      ok: true,
      data: { query: "?page=2&size=20" },
    })
  })

  it("404 → trả về; 503 → ném", async () => {
    server.use(http.get(url, () => problem(404, "CATEGORY_NOT_FOUND")))
    expect(await fetchCategoryProducts(api, "bia", 1, 20)).toEqual({
      ok: false,
    })
    server.use(http.get(url, () => problem(503, "INTERNAL_ERROR")))
    await expect(
      fetchCategoryProducts(api, "bia", 1, 20)
    ).rejects.toMatchObject({ status: 503 })
  })
})
