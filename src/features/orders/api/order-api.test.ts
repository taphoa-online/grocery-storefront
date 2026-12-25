import { http, HttpResponse } from "msw"
import { describe, expect, it } from "vitest"

import { cancelOrder, lookupOrder } from "@/features/orders/api/order-api"
import { createApi } from "@/lib/api/create-api"
import { API, server } from "@/test/msw-server"
import { orderOf } from "@/test/order"

const api = createApi({ baseUrl: API })
const order = orderOf()
const url = (action: string) => `${API}/api/orders/${order.code}/${action}`

function fail(action: string, status: number, code: string) {
  server.use(
    http.post(url(action), () => HttpResponse.json({ code }, { status }))
  )
}

describe("lookupOrder", () => {
  it("số điện thoại nằm trong body, không nằm trên đường dẫn", async () => {
    let seen: { url: string; body: unknown } | undefined
    server.use(
      http.post(url("lookup"), async ({ request }) => {
        seen = { url: request.url, body: await request.json() }
        return HttpResponse.json(order)
      })
    )
    expect(await lookupOrder(api, order.code, order.phone)).toEqual({
      ok: true,
      data: order,
    })
    expect(seen).toEqual({ url: url("lookup"), body: { phone: order.phone } })
  })

  it("ORDER_NOT_FOUND → trả về, không ném", async () => {
    fail("lookup", 404, "ORDER_NOT_FOUND")
    expect(await lookupOrder(api, order.code, order.phone)).toEqual({
      ok: false,
    })
  })

  it("lỗi máy chủ → ném", async () => {
    fail("lookup", 500, "INTERNAL_ERROR")
    await expect(
      lookupOrder(api, order.code, order.phone)
    ).rejects.toMatchObject({ status: 500 })
  })
})

describe("cancelOrder", () => {
  it("trả đơn đã huỷ", async () => {
    const cancelled = orderOf({ status: "CANCELLED", canCancel: false })
    server.use(http.post(url("cancel"), () => HttpResponse.json(cancelled)))
    expect(await cancelOrder(api, order.code, order.phone)).toEqual(cancelled)
  })

  it("cửa hàng đã xử lý → ném đúng mã", async () => {
    fail("cancel", 409, "ORDER_CANNOT_CANCEL")
    await expect(
      cancelOrder(api, order.code, order.phone)
    ).rejects.toMatchObject({ code: "ORDER_CANNOT_CANCEL" })
  })
})
