import { http, HttpResponse } from "msw"
import { expect, it } from "vitest"

import { fetchCheckout, postOrder } from "@/features/checkout/api/checkout-api"
import { createApi } from "@/lib/api/create-api"
import { checkoutOf, QUOTE, VALUES } from "@/test/checkout"
import { API, server } from "@/test/msw-server"
import { orderOf } from "@/test/order"

const api = createApi({ baseUrl: API })
const TOKEN = "a".repeat(43)
const BODY = {
  ...VALUES,
  note: null,
  quoteId: QUOTE,
  idempotencyKey: "5b0c0f5e-6d0f-4a52-9a53-0f7c1f0f8a11",
  paymentMethod: "COD",
} as const

it.each([TOKEN, null])("fetchCheckout gửi mã giỏ %j", async (token) => {
  let seen: string | null | undefined
  server.use(
    http.get(`${API}/api/checkout`, ({ request }) => {
      seen = request.headers.get("X-Cart-Token")
      return HttpResponse.json(checkoutOf())
    })
  )
  expect(await fetchCheckout(api, token)).toEqual(checkoutOf())
  expect(seen).toBe(token)
})

// 200: gửi lại khoá cũ, nhận lại đơn đã tạo.
it.each([201, 200])("postOrder %i → đơn hàng", async (status) => {
  let seen: unknown
  server.use(
    http.post(`${API}/api/orders`, async ({ request }) => {
      seen = [request.headers.get("X-Cart-Token"), await request.json()]
      return HttpResponse.json(orderOf(), { status })
    })
  )
  expect(await postOrder(api, TOKEN, BODY)).toEqual(orderOf())
  expect(seen).toEqual([TOKEN, BODY])
})

it("postOrder: lỗi → ném đúng mã", async () => {
  const code = "ORDER_QUOTE_CHANGED"
  server.use(
    http.post(`${API}/api/orders`, () =>
      HttpResponse.json({ code }, { status: 409 })
    )
  )
  await expect(postOrder(api, TOKEN, BODY)).rejects.toMatchObject({ code })
})
