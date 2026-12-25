import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { beforeEach, describe, expect, it, vi } from "vitest"

import { placeOrder } from "@/features/checkout/actions"
import { CheckoutForm } from "@/features/checkout/components/checkout-form"
import type { Checkout, PlaceFailure } from "@/features/checkout/types"
import { t } from "@/locales"
import { BLOCKED, checkoutOf, QUOTE, VALUES } from "@/test/checkout"

const push = vi.hoisted(() => vi.fn())
vi.mock("@/features/checkout/actions", () => ({ placeOrder: vi.fn() }))
vi.mock("next/navigation", async (original) => ({
  ...(await original<typeof import("next/navigation")>()),
  useRouter: () => ({ push }),
}))
const action = vi.mocked(placeOrder)
const c = t.checkout

const show = (checkout: Partial<Checkout> = {}) =>
  render(<CheckoutForm checkout={checkoutOf(checkout)} />)
const field = (name: string) => screen.getByRole("textbox", { name })
const button = (name: string) => screen.getByRole("button", { name })
const fail = (failure: PlaceFailure, fields = {}) =>
  ({ ok: false, failure, fields }) as const
const placed = { ok: true, code: "DH7K2M9QXW" } as const

async function fill() {
  for (const name of [
    "recipientName",
    "phone",
    "addressLine",
    "ward",
    "province",
  ] as const)
    await userEvent.type(field(c.field[name]), VALUES[name])
}
const submit = () => userEvent.click(button(c.submit))
const sent = (call: number) => action.mock.calls[call][0]

beforeEach(() => {
  action.mockReset()
  push.mockReset()
  sessionStorage.clear()
})

describe("đặt hàng", () => {
  it("gửi đúng thông tin, mở trang đơn, xoá dấu đang chờ", async () => {
    action.mockResolvedValue(placed)
    show()
    await fill()
    await submit()
    await vi.waitFor(() =>
      expect(push).toHaveBeenCalledWith("/don-hang/DH7K2M9QXW")
    )
    expect(sent(0)).toMatchObject({
      ...VALUES,
      note: null,
      quoteId: QUOTE,
      paymentMethod: "COD",
    })
    expect(screen.getByText(c.opening)).toBeVisible()
    expect(sessionStorage).toHaveLength(0)
  })

  it("chọn chuyển khoản", async () => {
    action.mockResolvedValue(placed)
    show()
    await fill()
    await userEvent.click(
      screen.getByRole("radio", { name: /Chuyển khoản ngân hàng/ })
    )
    await submit()
    expect(sent(0).paymentMethod).toBe("BANK_TRANSFER")
  })

  it("thiếu thông tin → báo theo ô, focus ô đầu tiên, không gửi", async () => {
    show()
    await userEvent.type(field(c.field.recipientName), "A")
    await submit()
    expect(field(c.field.phone)).toHaveFocus()
    expect(field(c.field.phone)).toHaveAccessibleDescription(c.phoneInvalid)
    expect(field(c.field.ward)).toHaveAccessibleDescription(c.required.ward)
    expect(action).not.toHaveBeenCalled()
  })

  it("backend báo ô sai → focus đúng ô, giữ thông tin đã nhập", async () => {
    action.mockResolvedValue(fail("invalid", { ward: "invalid" }))
    show()
    await fill()
    await submit()
    await vi.waitFor(() => expect(field(c.field.ward)).toHaveFocus())
    expect(field(c.field.ward)).toHaveValue(VALUES.ward)
    expect(field(c.field.ward)).toHaveAccessibleDescription(c.badCharacters)
  })
})

describe("chưa rõ kết quả", () => {
  it("khoá form, gửi lại đúng yêu cầu cũ kể cả khi bảng giá đã đổi", async () => {
    action.mockRejectedValueOnce(new TypeError("Failed to fetch"))
    action.mockResolvedValueOnce(placed)
    const { rerender } = show()
    await fill()
    await submit()
    expect(await screen.findByText(c.error.unknown)).toBeVisible()
    expect(field(c.field.phone)).toBeDisabled()
    expect(sessionStorage).toHaveLength(1)
    // Đơn đã tạo nên giỏ trống: vẫn phải còn nút "Thử lại".
    rerender(<CheckoutForm checkout={checkoutOf({ ...BLOCKED, items: [] })} />)
    await userEvent.click(button(t.common.retry))
    expect(sent(1)).toEqual(sent(0))
    await vi.waitFor(() => expect(push).toHaveBeenCalled())
  })

  it("trang cũ ở lần thử lại → vẫn khoá, vì lần đầu có thể đã tạo đơn", async () => {
    action.mockResolvedValueOnce(fail("unknown"))
    action.mockResolvedValueOnce(fail("stalePage"))
    show()
    await fill()
    await submit()
    await userEvent.click(
      await screen.findByRole("button", { name: t.common.retry })
    )
    expect(await screen.findByText(c.error.stalePage)).toBeVisible()
    expect(field(c.field.phone)).toBeDisabled()
    expect(sessionStorage).toHaveLength(1)
  })
})

it("giá đổi → xác nhận lại với bảng giá mới, khoá mới, giữ thông tin", async () => {
  action.mockResolvedValueOnce(fail("quoteChanged"))
  action.mockResolvedValueOnce(placed)
  const { rerender } = show()
  await fill()
  await submit()
  expect(await screen.findByText(c.error.quoteChanged)).toBeVisible()
  const quoteId = "b".repeat(64)
  rerender(<CheckoutForm checkout={checkoutOf({ quoteId, grandTotal: 150 })} />)
  expect(screen.getByText("150đ")).toBeVisible()
  await submit()
  expect(sent(1)).toMatchObject({ ...VALUES, note: null, quoteId })
  expect(sent(1).idempotencyKey).not.toBe(sent(0).idempotencyKey)
})

it("chuyển khoản không còn dùng được → về COD", async () => {
  show({ paymentMethods: ["COD"] })
  expect(screen.getAllByRole("radio")).toHaveLength(1)
  expect(screen.getByRole("radio")).toBeChecked()
})

describe("chưa đặt được", () => {
  it("có món chưa mua được → về giỏ", () => {
    show(BLOCKED)
    expect(screen.getByRole("link", { name: c.backToCart })).toHaveAttribute(
      "href",
      "/gio-hang"
    )
  })

  it("giỏ trống", () => {
    show({ ...BLOCKED, items: [] })
    expect(screen.getByText(t.cart.empty)).toBeVisible()
  })

  it("giỏ trống sau khi tải lại lúc chờ kết quả → báo đơn có thể đã đặt", () => {
    sessionStorage.setItem("pending-order", "1")
    show({ ...BLOCKED, items: [] })
    expect(screen.getByText(c.maybePlaced)).toBeVisible()
  })

  it("giỏ còn hàng → lần trước không tạo đơn, xoá dấu", () => {
    sessionStorage.setItem("pending-order", "1")
    show()
    expect(sessionStorage).toHaveLength(0)
  })
})
