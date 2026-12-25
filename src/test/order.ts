import type { Order } from "@/features/orders/types"

/** Đơn mẫu cho test: COD, vừa đặt. */
export function orderOf(order: Partial<Order> = {}): Order {
  return {
    code: "DH7K2M9QXW",
    status: "PENDING",
    paymentMethod: "COD",
    paymentStatus: "PENDING",
    canCancel: true,
    recipientName: "Nguyễn Văn A",
    phone: "0901234567",
    addressLine: "12 Lê Lợi",
    ward: "Phường Bến Thành",
    province: "TP. Hồ Chí Minh",
    note: null,
    items: [
      {
        slug: "bia",
        name: "Bia",
        unit: "lon",
        imageUrl: null,
        unitPrice: 100,
        quantity: 2,
        lineTotal: 200,
      },
    ],
    subtotal: 200,
    discountTotal: 0,
    shippingFee: 20,
    grandTotal: 220,
    bankTransfer: null,
    history: [{ event: "PLACED", at: "2026-12-25T08:00:00Z" }],
    createdAt: "2026-12-25T08:00:00Z",
    ...order,
  }
}
