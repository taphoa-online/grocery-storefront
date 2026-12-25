import Link from "next/link"

import { ProductImage } from "@/components/patterns/product-image"
import { Badge } from "@/components/ui/badge"
import { Notice } from "@/components/ui/notice"
import { BankTransfer } from "@/features/orders/components/bank-transfer"
import { CancelOrder } from "@/features/orders/components/cancel-order"
import {
  isTransferOverdue,
  orderStatusView,
} from "@/features/orders/lib/order-status-view"
import type { Order, OrderItem } from "@/features/orders/types"
import { formatDateTime } from "@/lib/date-time"
import { formatVnd } from "@/lib/money"
import { productHref } from "@/lib/routes"
import { t } from "@/locales"

function Item({ item }: { item: OrderItem }) {
  const { slug, name, unit, unitPrice, quantity, lineTotal, imageUrl } = item
  return (
    <li className="grid grid-cols-[4rem_minmax(0,1fr)] gap-x-4 border-b border-hairline py-4">
      <ProductImage url={imageUrl} alt="" sizes="64px" />
      <div className="flex flex-col gap-1">
        {slug ? (
          <Link
            href={productHref(slug)}
            className="rounded-sm wrap-anywhere hover:underline"
          >
            {name}
          </Link>
        ) : (
          <p className="wrap-anywhere">{name}</p>
        )}
        <div className="flex flex-wrap justify-between gap-x-4">
          <p className="text-body wrap-anywhere text-ink-2">
            {formatVnd(unitPrice)} {t.product.perUnit(unit)} × {quantity}
          </p>
          <p className="ml-auto text-price tabular-nums">
            {formatVnd(lineTotal)}
          </p>
        </div>
      </div>
    </li>
  )
}

function Totals({ order }: { order: Order }) {
  const rows = [
    [t.order.subtotal, formatVnd(order.subtotal)],
    ...(order.discountTotal > 0
      ? [[t.order.discount, `−${formatVnd(order.discountTotal)}`]]
      : []),
    [
      t.order.shippingFee,
      order.shippingFee > 0
        ? formatVnd(order.shippingFee)
        : t.order.freeShipping,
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
        <dd className="text-price-lg tabular-nums">
          {formatVnd(order.grandTotal)}
        </dd>
      </div>
    </dl>
  )
}

/** Trang một đơn hàng. `now`: mili-giây lúc dựng trang. */
export function OrderView({ order, now }: { order: Order; now: number }) {
  const { label, tone, note } = orderStatusView(order)
  const { bankTransfer } = order
  const overdue = !!bankTransfer && isTransferOverdue(bankTransfer.dueAt, now)
  return (
    <>
      <div className="flex flex-col items-start gap-2">
        <h1 className="text-page-title">{t.order.titleOf(order.code)}</h1>
        <Badge tone={tone}>{t.order.status[label]}</Badge>
        {overdue ? (
          <Notice tone="warning">
            <p>{t.order.transfer.overdue}</p>
          </Notice>
        ) : (
          note && <p>{t.order.statusNote[note]}</p>
        )}
        <p className="text-body text-ink-2">{t.order.keepCode}</p>
      </div>
      <div className="grid gap-x-12 gap-y-8 lg:grid-cols-[minmax(0,1fr)_22.5rem]">
        <div className="flex flex-col gap-8">
          {bankTransfer && !overdue && <BankTransfer transfer={bankTransfer} />}
          <section>
            <h2 className="pb-3 text-section-title">{t.order.items}</h2>
            <ul className="border-t border-hairline">
              {order.items.map((item, index) => (
                <Item key={index} item={item} />
              ))}
            </ul>
          </section>
        </div>
        <div className="flex flex-col gap-8">
          <Totals order={order} />
          <section className="flex flex-col gap-1 wrap-anywhere">
            <h2 className="text-section-title">{t.order.payment}</h2>
            <p>{t.order.paymentMethod[order.paymentMethod]}</p>
            <p className="text-ink-2">
              {t.order.paymentStatus[order.paymentStatus]}
            </p>
          </section>
          <section className="flex flex-col gap-1 wrap-anywhere">
            <h2 className="text-section-title">{t.order.delivery}</h2>
            <p>{order.recipientName}</p>
            <p>{order.phone}</p>
            <p>{[order.addressLine, order.ward, order.province].join(", ")}</p>
            {order.note && (
              <p className="whitespace-pre-line text-ink-2">
                {t.order.noteOf(order.note)}
              </p>
            )}
          </section>
          <section className="flex flex-col gap-2">
            <h2 className="text-section-title">{t.order.history}</h2>
            <ol className="flex flex-col gap-2">
              {order.history.map(({ event, at }, index) => (
                <li key={index}>
                  <p>{t.order.event[event]}</p>
                  <p className="text-caption text-ink-2">
                    <time dateTime={at}>{formatDateTime(at)}</time>
                  </p>
                </li>
              ))}
            </ol>
          </section>
          <CancelOrder
            code={order.code}
            canCancel={order.canCancel}
            waitingTransfer={bankTransfer !== null}
          />
        </div>
      </div>
    </>
  )
}
