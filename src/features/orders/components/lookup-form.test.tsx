import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { beforeEach, expect, it, vi } from "vitest"

import { findOrder } from "@/features/orders/actions"
import { LookupForm } from "@/features/orders/components/lookup-form"
import { t } from "@/locales"

const push = vi.hoisted(() => vi.fn())
vi.mock("@/features/orders/actions", () => ({ findOrder: vi.fn() }))
vi.mock("next/navigation", async (original) => ({
  ...(await original<typeof import("next/navigation")>()),
  useRouter: () => ({ push }),
}))
const action = vi.mocked(findOrder)

const code = () => screen.getByRole("textbox", { name: t.order.code })
const phone = () => screen.getByRole("textbox", { name: t.order.phone })
const submit = () =>
  userEvent.click(screen.getByRole("button", { name: t.order.lookup.submit }))

beforeEach(() => {
  action.mockReset()
  push.mockReset()
})

it("đúng → mở trang đơn và xoá form", async () => {
  action.mockResolvedValue({ ok: true, code: "DH7K2M9QXW" })
  render(<LookupForm />)
  await userEvent.type(code(), "dh7k2m9qxw")
  await userEvent.type(phone(), "090 123 4567{Enter}")
  await vi.waitFor(() =>
    expect(push).toHaveBeenCalledWith("/don-hang/DH7K2M9QXW")
  )
  expect(action).toHaveBeenCalledWith({
    code: "DH7K2M9QXW",
    phone: "0901234567",
  })
  expect(phone()).toHaveValue("")
})

it("sai dạng → báo theo ô, focus ô sai đầu tiên, không gửi", async () => {
  render(<LookupForm code="DH7K2M9QXW" />)
  await userEvent.type(phone(), "123")
  await submit()
  expect(phone()).toHaveFocus()
  expect(phone()).toHaveAccessibleDescription(t.order.lookup.invalid.phone)
  expect(code()).toBeValid()
  expect(action).not.toHaveBeenCalled()
  await userEvent.type(phone(), "4")
  expect(screen.queryByText(t.order.lookup.invalid.phone)).toBeNull()
})

it.each([
  [
    "không tìm thấy",
    () => action.mockResolvedValue({ ok: false, failure: "notFound" }),
    t.order.error.notFound,
  ],
  [
    "mất mạng",
    () => action.mockRejectedValue(new TypeError("Failed to fetch")),
    t.order.lookup.failed,
  ],
])("%s → báo lỗi, giữ thông tin đã nhập", async (_, mock, message) => {
  mock()
  render(<LookupForm code="DH7K2M9QXW" />)
  await userEvent.type(phone(), "0901234567")
  await submit()
  expect(await screen.findByRole("alert")).toHaveTextContent(message)
  expect(phone()).toHaveValue("0901234567")
  expect(push).not.toHaveBeenCalled()
})
