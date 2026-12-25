import type { PaymentMethod } from "@/features/orders/types"
import { t } from "@/locales"

export function PaymentMethods({
  available,
  value,
  onChange,
}: {
  available: readonly PaymentMethod[]
  value: PaymentMethod
  onChange: (method: PaymentMethod) => void
}) {
  return (
    <fieldset className="flex flex-col gap-3">
      <legend className="pb-3 text-section-title">
        {t.checkout.paymentMethod}
      </legend>
      {available.map((method) => (
        <label
          key={method}
          className="flex min-h-11 cursor-pointer items-start gap-3 rounded-md border border-border-input px-4 py-3 has-checked:border-brand-600 has-checked:bg-brand-50 has-disabled:cursor-not-allowed"
        >
          <input
            type="radio"
            name="paymentMethod"
            value={method}
            checked={method === value}
            onChange={() => onChange(method)}
            className="mt-0.5 size-5 shrink-0 accent-brand-600"
          />
          <span className="flex flex-col">
            {t.order.paymentMethod[method]}
            <span className="text-body text-ink-2">
              {t.checkout.paymentHint[method]}
            </span>
          </span>
        </label>
      ))}
    </fieldset>
  )
}
