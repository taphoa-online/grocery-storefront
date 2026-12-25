import { http, HttpResponse } from "msw"
import { describe, expect, it } from "vitest"

import {
  addCartItem,
  fetchCart,
  removeCartItem,
  updateCartItem,
} from "@/features/cart/api/cart-api"
import { createApi } from "@/lib/api/create-api"
import { cartOf } from "@/test/cart"
import { API, server } from "@/test/msw-server"

const api = createApi({ baseUrl: API })
const OLD = "a".repeat(43)
const NEW = "b".repeat(43)
const cart = cartOf({})
const BODY = {
  productSlug: "bia",
  quantity: 2,
  idempotencyKey: "5b0c0f5e-6d0f-4a52-9a53-0f7c1f0f8a11",
}

/** Ghi lại request rồi trả giỏ mẫu, kèm header mã giỏ nếu có. */
function capture(method: "get" | "post" | "put" | "delete", path: string) {
  const seen: { token?: string | null; body?: string } = {}
  const reply = { token: null as string | null }
  server.use(
    http[method](`${API}${path}`, async ({ request }) => {
      seen.token = request.headers.get("X-Cart-Token")
      seen.body = await request.text()
      const headers = reply.token ? { "X-Cart-Token": reply.token } : undefined
      return HttpResponse.json(cart, { headers })
    })
  )
  return { seen, reply }
}

describe("fetchCart", () => {
  it("gửi mã giỏ, trả giỏ", async () => {
    const { seen } = capture("get", "/api/cart")
    expect(await fetchCart(api, OLD)).toEqual(cart)
    expect(seen.token).toBe(OLD)
  })

  it("chưa có giỏ → không gửi header", async () => {
    const { seen } = capture("get", "/api/cart")
    await fetchCart(api, null)
    expect(seen.token).toBeNull()
  })
})

describe("addCartItem", () => {
  it("backend vừa tạo giỏ → trả mã mới", async () => {
    const { seen, reply } = capture("post", "/api/cart/items")
    reply.token = NEW
    const response = await addCartItem(api, null, BODY)
    expect(response).toEqual({ cart, token: NEW })
    expect(JSON.parse(seen.body!)).toEqual(BODY)
  })

  it("mã cũ hết hạn, backend cấp mã khác → dùng mã khác", async () => {
    capture("post", "/api/cart/items").reply.token = NEW
    expect((await addCartItem(api, OLD, BODY)).token).toBe(NEW)
  })

  it.each([null, "sai-dạng".slice(0, 3)])(
    "header trả về %j → giữ mã đang có",
    async (token) => {
      capture("post", "/api/cart/items").reply.token = token
      expect((await addCartItem(api, OLD, BODY)).token).toBe(OLD)
    }
  )

  it("lỗi 422 → ném, giữ số hàng còn lại", async () => {
    const errors = [{ field: "quantity", reason: "MAX", params: { max: 3 } }]
    server.use(
      http.post(`${API}/api/cart/items`, () =>
        HttpResponse.json(
          { code: "CART_STOCK_INSUFFICIENT", errors },
          { status: 422 }
        )
      )
    )
    await expect(addCartItem(api, OLD, BODY)).rejects.toMatchObject({ errors })
  })
})

it("updateCartItem gửi số lượng mới", async () => {
  const { seen } = capture("put", "/api/cart/items/bia")
  expect(await updateCartItem(api, OLD, "bia", 3)).toEqual({ cart, token: OLD })
  expect(seen).toEqual({ token: OLD, body: '{"quantity":3}' })
})

it("removeCartItem", async () => {
  const { seen } = capture("delete", "/api/cart/items/bia")
  expect(await removeCartItem(api, OLD, "bia")).toEqual({ cart, token: OLD })
  expect(seen).toEqual({ token: OLD, body: "" })
})
