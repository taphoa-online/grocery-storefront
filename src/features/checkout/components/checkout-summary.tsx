import {
  freeShippingGap,
  type ReadyCheckout,
} from "@/features/checkout/lib/ready-checkout"
import { OrderTotals } from "@/features/orders/components/order-totals"
import { formatVnd } from "@/lib/money"
import { t } from "@/locales"

export function CheckoutSummary({ checkout }: { checkout: ReadyCheckout }) {
  const gap = freeShippingGap(checkout)
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-section-title">{t.checkout.summary}</h2>
      <ul className="flex flex-col gap-2">
        {checkout.items.map((item) => (
          <li
            key={item.slug}
            className="flex justify-between gap-x-4 text-body"
          >
            <span className="wrap-anywhere">
              {item.name} × {item.quantity}
            </span>
            <span className="shrink-0 tabular-nums">
              {item.lineTotal !== null && formatVnd(item.lineTotal)}
            </span>
          </li>
        ))}
      </ul>
      <OrderTotals {...checkout} />
      {gap !== null && (
        <p className="text-body text-ink-2">
          {t.checkout.freeShippingGap(formatVnd(gap))}
        </p>
      )}
    </section>
  )
}
