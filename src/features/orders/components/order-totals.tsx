import type { Order } from "@/features/orders/types"
import { formatVnd } from "@/lib/money"
import { t } from "@/locales"

/** Bảng tiền (DESIGN.md 2.5), dùng chung cho trang thanh toán và trang đơn. Mọi số lấy từ backend. */
export function OrderTotals({
  subtotal,
  discountTotal,
  shippingFee,
  grandTotal,
}: Pick<Order, "subtotal" | "discountTotal" | "shippingFee" | "grandTotal">) {
  const rows = [
    [t.order.subtotal, formatVnd(subtotal)],
    ...(discountTotal > 0
      ? [[t.order.discount, `−${formatVnd(discountTotal)}`]]
      : []),
    [
      t.order.shippingFee,
      shippingFee > 0 ? formatVnd(shippingFee) : t.order.freeShipping,
    ],
  ]
  return (
    <dl className="flex flex-col gap-2">
      {rows.map(([label, value]) => (
        <div key={label} className="flex flex-wrap justify-between gap-x-4">
          <dt>{label}</dt>
          <dd className="tabular-nums">{value}</dd>
        </div>
      ))}
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 border-t border-hairline pt-2">
        <dt>{t.order.grandTotal}</dt>
        <dd className="text-price-lg tabular-nums">{formatVnd(grandTotal)}</dd>
      </div>
    </dl>
  )
}
