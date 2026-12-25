import { act, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { beforeEach, describe, expect, it, vi } from "vitest"

import { changeQuantity, removeFromCart } from "@/features/cart/actions"
import { publishCart, publishItemCount } from "@/features/cart/cart-store"
import { CartLink } from "@/features/cart/components/cart-link"
import { CartView } from "@/features/cart/components/cart-view"
import type { Cart, CartResult } from "@/features/cart/types"
import { t } from "@/locales"
import { cartOf } from "@/test/cart"

vi.mock("@/features/cart/actions", () => ({
  changeQuantity: vi.fn(),
  removeFromCart: vi.fn(),
}))
const change = vi.mocked(changeQuantity)
const remove = vi.mocked(removeFromCart)

const ok = (cart: Cart): CartResult => ({ ok: true, cart })
const stock = (max: number, cart: Cart): CartResult => ({
  ok: false,
  failure: { code: "CART_STOCK_INSUFFICIENT", max, outcomeUnknown: false },
  cart,
})
const button = (name: string) => screen.getByRole("button", { name })
const input = () => screen.getByRole("textbox", { name: t.quantity.input })
const plus = () => userEvent.click(button(t.quantity.increase))

beforeEach(() => {
  change.mockReset()
  remove.mockReset()
})

describe("sửa số lượng", () => {
  it("bấm nhiều lần chỉ gửi một lần, với số cuối", async () => {
    change.mockResolvedValue(ok(cartOf({ quantity: 3, lineTotal: 300 })))
    render(<CartView cart={cartOf({})} />)
    await plus()
    await plus()
    expect(input()).toHaveValue("3")
    expect(screen.getByText(t.cart.saving)).toBeVisible()
    await vi.waitFor(() => expect(screen.getAllByText("300đ")).toHaveLength(2))
    expect(change.mock.calls).toEqual([["bia", 3]])
  })

  it("không đủ hàng → về số cũ, bấm để đổi thành số còn lại", async () => {
    change.mockResolvedValueOnce(stock(3, cartOf({ quantity: 2 })))
    change.mockResolvedValueOnce(ok(cartOf({ quantity: 3 })))
    render(<CartView cart={cartOf({ quantity: 2 })} />)
    await userEvent.clear(input())
    await userEvent.type(input(), "9")
    const fix = await screen.findByRole("button", { name: t.cart.changeTo(3) })
    expect(screen.getByText(t.cart.error.onlyLeft(3))).toBeVisible()
    expect(input()).toHaveValue("2")
    await userEvent.click(fix)
    expect(change).toHaveBeenLastCalledWith("bia", 3)
    expect(input()).toHaveValue("3")
    expect(screen.queryByRole("alert")).toBeNull()
  })

  it("vừa hết hàng → không mời đổi thành 0", async () => {
    change.mockResolvedValue(stock(0, cartOf({ status: "OUT_OF_STOCK" })))
    render(<CartView cart={cartOf({})} />)
    await plus()
    expect(await screen.findByText(t.cart.error.outOfStock)).toBeVisible()
    expect(screen.queryByRole("button", { name: /0/ })).toBeNull()
  })

  it("mất mạng → giữ số vừa chọn, thử lại được", async () => {
    change.mockRejectedValueOnce(new TypeError("Failed to fetch"))
    change.mockResolvedValueOnce(ok(cartOf({ quantity: 2 })))
    render(<CartView cart={cartOf({})} />)
    await plus()
    await userEvent.click(
      await screen.findByRole("button", { name: t.common.retry })
    )
    expect(change.mock.calls).toEqual([
      ["bia", 2],
      ["bia", 2],
    ])
  })

  it("sửa tiếp khi lần trước chưa xong → không bị số cũ đè", async () => {
    let finish: (result: CartResult) => void = () => {}
    change.mockReturnValueOnce(new Promise((resolve) => (finish = resolve)))
    change.mockResolvedValueOnce(ok(cartOf({ quantity: 3 })))
    render(<CartView cart={cartOf({})} />)
    await plus()
    await vi.waitFor(() => expect(change).toHaveBeenCalledTimes(1))
    await plus()
    await act(async () => finish(ok(cartOf({ quantity: 2 }))))
    expect(input()).toHaveValue("3")
    await vi.waitFor(() => expect(change).toHaveBeenLastCalledWith("bia", 3))
  })

  it("rời trang khi đang chờ → gửi ngay", async () => {
    change.mockResolvedValue(ok(cartOf({ quantity: 2 })))
    const { unmount } = render(<CartView cart={cartOf({})} />)
    await plus()
    unmount()
    expect(change.mock.calls).toEqual([["bia", 2]])
  })
})

describe("nút Đặt hàng", () => {
  const link = () => screen.queryByRole("link", { name: t.checkout.submit })

  it("khoá tới khi số lượng đã lưu", async () => {
    change.mockResolvedValue(ok(cartOf({ quantity: 2 })))
    render(<CartView cart={cartOf({})} />)
    expect(link()).toHaveAttribute("href", "/thanh-toan")
    await plus()
    expect(link()).toBeNull()
    expect(button(t.checkout.submit)).toBeDisabled()
    await vi.waitFor(() => expect(link()).toBeVisible())
  })

  it("chưa lưu được vì mất mạng → vẫn khoá", async () => {
    change.mockRejectedValue(new TypeError("Failed to fetch"))
    render(<CartView cart={cartOf({})} />)
    await plus()
    await screen.findByRole("button", { name: t.common.retry })
    expect(link()).toBeNull()
  })

  it("có món chưa mua được → khoá", () => {
    render(<CartView cart={cartOf({ status: "OUT_OF_STOCK" })} />)
    expect(button(t.checkout.submit)).toBeDisabled()
  })
})

describe("bỏ món", () => {
  it("món cuối → báo, đưa focus tới câu báo, hiện giỏ trống", async () => {
    remove.mockResolvedValue(ok(cartOf()))
    render(<CartView cart={cartOf({})} />)
    await userEvent.click(button(t.cart.removeItem("Bia")))
    const notice = await screen.findByText(t.cart.removed("Bia"))
    expect(document.activeElement).toContainElement(notice)
    expect(screen.getByText(t.cart.empty)).toBeVisible()
  })

  it("bỏ ngay sau khi sửa số → không gửi lần sửa", async () => {
    remove.mockResolvedValue(ok(cartOf({ slug: "sua", name: "Sữa" })))
    render(<CartView cart={cartOf({})} />)
    await plus()
    await userEvent.click(button(t.cart.removeItem("Bia")))
    await screen.findByText("Sữa")
    await new Promise((resolve) => setTimeout(resolve, 600))
    expect(change).not.toHaveBeenCalled()
  })

  it("mất mạng → món vẫn còn, báo lỗi", async () => {
    remove.mockRejectedValue(new TypeError("Failed to fetch"))
    render(<CartView cart={cartOf({})} />)
    await userEvent.click(button(t.cart.removeItem("Bia")))
    expect(await screen.findByText(t.cart.error.unknown.remove)).toBeVisible()
    expect(button(t.cart.removeItem("Bia"))).toBeEnabled()
  })
})

it("món ngừng bán: không liên kết, không sửa được, chỉ bỏ", () => {
  const item = { status: "UNAVAILABLE", price: null, lineTotal: null } as const
  render(<CartView cart={cartOf(item)} />)
  expect(screen.getByText(t.cart.problem.unavailable)).toBeVisible()
  expect(screen.getByText(t.cart.notReady)).toBeVisible()
  expect(screen.queryByRole("link")).toBeNull()
  expect(screen.queryByRole("textbox")).toBeNull()
  expect(button(t.cart.removeItem("Bia"))).toBeEnabled()
})

describe("giỏ dùng chung", () => {
  it("dữ liệu trang mới hơn thì dùng dữ liệu trang", () => {
    publishCart(cartOf({ name: "Cũ" }))
    render(<CartView cart={cartOf({ name: "Mới" })} />)
    expect(screen.getByText("Mới")).toBeVisible()
  })

  it("số món đầu trang theo giỏ, không bị số tải trước đè", () => {
    vi.stubGlobal("fetch", () => new Promise(() => {}))
    publishCart(cartOf({}, { slug: "sua" }))
    publishItemCount(0)
    render(<CartLink />)
    expect(
      screen.getByRole("link", { name: t.cart.linkWithCount(2) })
    ).toHaveTextContent("2")
    act(() => publishCart(cartOf()))
    expect(screen.getByRole("link", { name: t.cart.title })).toBeVisible()
    vi.unstubAllGlobals()
  })
})
