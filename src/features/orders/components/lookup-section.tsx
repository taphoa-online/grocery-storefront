import { LookupForm } from "@/features/orders/components/lookup-form"
import { t } from "@/locales"

/** Nội dung trang tra cứu, cũng hiện ở trang đơn khi máy này không còn nhớ số điện thoại của đơn. */
export function LookupSection({ code }: { code?: string }) {
  return (
    <>
      <div className="flex flex-col gap-2">
        <h1 className="text-page-title">{t.order.lookup.title}</h1>
        <p className="text-ink-2">{t.order.lookup.description}</p>
      </div>
      <LookupForm code={code} />
    </>
  )
}
