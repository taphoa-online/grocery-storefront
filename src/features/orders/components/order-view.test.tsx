import { render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { beforeEach, describe, expect, it, vi } from "vitest"

import { cancelMyOrder } from "@/features/orders/actions"
import { OrderView } from "@/features/orders/components/order-view"
import type { Order } from "@/features/orders/types"
import { t } from "@/locales"
import { orderOf } from "@/test/order"

vi.mock("@/features/orders/actions", () => ({ cancelMyOrder: vi.fn() }))
const action = vi.mocked(cancelMyOrder)

const NOW = Date.parse("2026-12-25T09:00:00Z")
const show = (order: Partial<Order> = {}, now = NOW) =>
  render(<OrderView order={orderOf(order)} now={now} />)
const transfer: Partial<Order> = {
  paymentMethod: "BANK_TRANSFER",
  bankTransfer: {
    bankName: "ACB",
    accountNumber: "0123456789",
    accountName: "NGUYEN VAN THU",
    amount: 220,
    content: "DH7K2M9QXW",
    qrPayload: "000201010212",
    dueAt: "2026-12-26T08:00:00Z",
  },
}
const button = (name: string) => screen.getByRole("button", { name })
const c = t.order.cancel

beforeEach(() => action.mockReset())

describe("OrderView", () => {
  it("chờ chuyển khoản: có mã QR và đủ thông tin bằng chữ", () => {
    show(transfer)
    expect(screen.getByRole("img", { name: t.order.transfer.qr })).toBeVisible()
    for (const text of ["ACB", "0123456789", "NGUYEN VAN THU", "DH7K2M9QXW"])
      expect(screen.getByText(text)).toBeVisible()
    expect(
      screen.getByText(t.order.transfer.dueAt("15:00 26/12/2026"))
    ).toBeVisible()
  })

  it("quá hạn chuyển khoản: không mời chuyển tiền nữa", () => {
    show(transfer, Date.parse("2026-12-26T08:00:00Z"))
    expect(screen.getByText(t.order.transfer.overdue)).toBeVisible()
    expect(screen.queryByText(t.order.statusNote.waitTransfer)).toBeNull()
    expect(screen.queryByRole("img")).toBeNull()
    expect(screen.queryByText("0123456789")).toBeNull()
  })

  it("sản phẩm không còn bán → không có liên kết", () => {
    const [item] = orderOf().items
    show({ items: [item, { ...item, slug: null, name: "Sữa" }] })
    expect(screen.getByRole("link", { name: "Bia" })).toBeVisible()
    expect(screen.getByText("Sữa")).toBeVisible()
    expect(screen.queryByRole("link", { name: "Sữa" })).toBeNull()
  })

  it("miễn phí giao; giảm giá chỉ hiện khi có", () => {
    show({ shippingFee: 0 })
    expect(screen.getByText(t.order.freeShipping)).toBeVisible()
    expect(screen.queryByText(t.order.discount)).toBeNull()
  })
})

describe("huỷ đơn", () => {
  it("hỏi lại trước; giữ đơn thì không gửi", async () => {
    show()
    await userEvent.click(button(c.open))
    const group = screen.getByRole("group", { name: c.question })
    expect(group).toHaveFocus()
    expect(within(group).queryByText(c.alreadyPaid)).toBeNull()
    await userEvent.click(button(c.keep))
    expect(button(c.open)).toBeVisible()
    expect(action).not.toHaveBeenCalled()
  })

  it("chờ chuyển khoản → nhắc người đã chuyển tiền", async () => {
    show(transfer)
    await userEvent.click(button(c.open))
    expect(screen.getByText(c.alreadyPaid)).toBeVisible()
  })

  it("huỷ xong: báo và đưa focus tới câu báo", async () => {
    action.mockResolvedValue(null)
    const { rerender } = show()
    await userEvent.click(button(c.open))
    await userEvent.click(button(c.confirm))
    rerender(
      <OrderView
        order={orderOf({ status: "CANCELLED", canCancel: false })}
        now={NOW}
      />
    )
    const done = await screen.findByText(c.done)
    expect(document.activeElement).toContainElement(done)
    expect(screen.queryByRole("button")).toBeNull()
    expect(action).toHaveBeenCalledWith("DH7K2M9QXW")
  })

  it("mất mạng → chưa rõ kết quả, bấm lại được", async () => {
    action.mockRejectedValueOnce(new TypeError("Failed to fetch"))
    action.mockResolvedValueOnce(null)
    show()
    await userEvent.click(button(c.open))
    await userEvent.click(button(c.confirm))
    expect(await screen.findByRole("alert")).toHaveTextContent(c.failed)
    await userEvent.click(button(c.confirm))
    expect(await screen.findByText(c.done)).toBeVisible()
  })

  it("cửa hàng đã xử lý → báo lý do", async () => {
    action.mockResolvedValue("cannotCancel")
    show()
    await userEvent.click(button(c.open))
    await userEvent.click(button(c.confirm))
    expect(await screen.findByRole("alert")).toHaveTextContent(
      t.order.error.cannotCancel
    )
  })

  it("đơn không huỷ được → không có nút", () => {
    show({ canCancel: false })
    expect(screen.queryByRole("button")).toBeNull()
  })
})
