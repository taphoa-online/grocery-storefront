import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { beforeEach, describe, expect, it, vi } from "vitest"

import { addToCart } from "@/features/cart/actions"
import { AddToCart } from "@/features/cart/components/add-to-cart"
import type { CartFailure } from "@/features/cart/types"
import { t } from "@/locales"
import { cartOf } from "@/test/cart"

vi.mock("@/features/cart/actions", () => ({ addToCart: vi.fn() }))
const action = vi.mocked(addToCart)

const added = { ok: true, cart: cartOf({ price: 100 }) } as const
const failed = (failure: Partial<CartFailure>) =>
  ({
    ok: false,
    failure: { code: "X", max: null, outcomeUnknown: false, ...failure },
    cart: null,
  }) as const

const setup = (inStock = true, price = 100) =>
  render(<AddToCart slug="bia" name="Bia" price={price} inStock={inStock} />)
const button = (name: string) => screen.getByRole("button", { name })
const plus = () => button(t.quantity.increase)
const input = () => screen.getByRole("textbox", { name: t.quantity.input })
const sent = (call: number) => action.mock.calls[call][0]

beforeEach(() => action.mockReset())

describe("AddToCart", () => {
  it("thêm đúng số lượng, báo thành công, số về 1", async () => {
    action.mockResolvedValue(added)
    setup()
    await userEvent.click(plus())
    await userEvent.click(button(t.cart.addToCart))
    expect(await screen.findByRole("status")).toHaveTextContent(t.cart.added)
    expect(screen.getByRole("link", { name: t.cart.view })).toBeVisible()
    expect(sent(0)).toMatchObject({ slug: "bia", quantity: 2 })
    expect(input()).toHaveValue("1")
  })

  it("mỗi lần thêm xong là một khoá mới", async () => {
    action.mockResolvedValue(added)
    setup()
    await userEvent.click(button(t.cart.addToCart))
    await userEvent.click(button(t.cart.addToCart))
    expect(sent(0).idempotencyKey).not.toBe(sent(1).idempotencyKey)
  })

  it("chưa rõ kết quả → khoá số lượng, thử lại đúng yêu cầu cũ", async () => {
    action.mockRejectedValueOnce(new TypeError("Failed to fetch"))
    action.mockResolvedValueOnce(added)
    setup()
    await userEvent.click(plus())
    await userEvent.click(button(t.cart.addToCart))
    expect(await screen.findByText(t.cart.error.unknown.add)).toBeVisible()
    expect(input()).toBeDisabled()
    await userEvent.click(button(t.common.retry))
    expect(sent(1)).toEqual(sent(0))
    expect(await screen.findByText(t.cart.added)).toBeVisible()
  })

  it("lỗi rõ ràng → báo lỗi, lần sau dùng khoá mới", async () => {
    action.mockResolvedValue(
      failed({ code: "CART_STOCK_INSUFFICIENT", max: 3 })
    )
    setup()
    await userEvent.click(button(t.cart.addToCart))
    expect(await screen.findByRole("alert")).toHaveTextContent(
      t.cart.error.onlyLeftWithCart(3)
    )
    expect(input()).toBeEnabled()
    await userEvent.click(button(t.cart.addToCart))
    expect(sent(1).idempotencyKey).not.toBe(sent(0).idempotencyKey)
  })

  it("giá trên trang đã cũ → báo giá mới", async () => {
    action.mockResolvedValue(added)
    setup(true, 90)
    await userEvent.click(button(t.cart.addToCart))
    expect(await screen.findByText(t.cart.priceNow("100đ"))).toBeVisible()
  })

  it("hết hàng → khoá nút, không có ô số lượng", () => {
    setup(false)
    expect(button(t.cart.addToCart)).toBeDisabled()
    expect(screen.queryByRole("textbox")).toBeNull()
  })
})
