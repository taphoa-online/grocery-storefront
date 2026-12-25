import type { Order } from "@/features/orders/types"
import type { Messages } from "@/locales"

export type OrderStatusView = {
  /** Khoá của `t.order.status`. */
  label: keyof Messages["order"]["status"]
  tone: "success" | "warning" | "info" | "neutral"
  /** Khoá của `t.order.statusNote`: chuyện gì xảy ra tiếp theo. */
  note: keyof Messages["order"]["statusNote"] | null
}

/** Trạng thái đơn hiện gì cho khách. Trạng thái lạ (backend mới hơn) vẫn hiện được. */
export function orderStatusView({
  status,
  paymentMethod,
  paymentStatus,
}: Pick<Order, "status" | "paymentMethod" | "paymentStatus">): OrderStatusView {
  switch (status) {
    case "PENDING":
      return {
        label: "PENDING",
        tone: "warning",
        note: paymentMethod === "BANK_TRANSFER" ? "waitTransfer" : "waitShop",
      }
    case "CONFIRMED":
      return { label: "CONFIRMED", tone: "info", note: "preparing" }
    case "SHIPPING":
      return { label: "SHIPPING", tone: "info", note: null }
    case "COMPLETED":
      return { label: "COMPLETED", tone: "success", note: null }
    case "CANCELLED":
      return {
        label: "CANCELLED",
        tone: "neutral",
        note:
          paymentStatus === "SUCCEEDED"
            ? "willRefund"
            : paymentStatus === "REFUNDED"
              ? "refunded"
              : null,
      }
    default:
      return { label: "OTHER", tone: "neutral", note: null }
  }
}

/** Quá hạn chuyển khoản: đơn sắp tự huỷ, không được mời khách chuyển tiền nữa. Hạn sai dạng coi như còn hạn. */
export function isTransferOverdue(dueAt: string, now: number): boolean {
  return Date.parse(dueAt) <= now
}
