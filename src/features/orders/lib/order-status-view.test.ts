import { describe, expect, it } from "vitest"

import {
  isTransferOverdue,
  orderStatusView,
} from "@/features/orders/lib/order-status-view"
import type { Order, OrderStatus } from "@/features/orders/types"

const view = (
  status: OrderStatus,
  paymentStatus: Order["paymentStatus"] = "PENDING",
  paymentMethod: Order["paymentMethod"] = "COD"
) => orderStatusView({ status, paymentMethod, paymentStatus })

describe("orderStatusView", () => {
  it.each([
    ["PENDING", "warning", "waitShop"],
    ["CONFIRMED", "info", "preparing"],
    ["SHIPPING", "info", null],
    ["COMPLETED", "success", null],
    ["CANCELLED", "neutral", null],
  ] as const)("%s", (status, tone, note) => {
    expect(view(status)).toEqual({ label: status, tone, note })
  })

  it("chờ chuyển khoản", () => {
    expect(view("PENDING", "PENDING", "BANK_TRANSFER").note).toBe(
      "waitTransfer"
    )
  })

  it.each([
    ["SUCCEEDED", "willRefund"],
    ["REFUNDED", "refunded"],
    ["FAILED", null],
  ] as const)("đã huỷ, tiền %s → %s", (paymentStatus, note) => {
    expect(view("CANCELLED", paymentStatus, "BANK_TRANSFER").note).toBe(note)
  })

  it("trạng thái lạ → vẫn hiện được", () => {
    expect(view("RETURNED" as OrderStatus)).toEqual({
      label: "OTHER",
      tone: "neutral",
      note: null,
    })
  })
})

describe("isTransferOverdue", () => {
  const due = "2026-12-26T08:00:00Z"
  const at = Date.parse(due)

  it.each([
    [at - 1, false],
    [at, true],
    [at + 1, true],
  ])("%i → %s", (now, overdue) => {
    expect(isTransferOverdue(due, now)).toBe(overdue)
  })

  it("hạn sai dạng → còn hạn", () => {
    expect(isTransferOverdue("x", at)).toBe(false)
  })
})
