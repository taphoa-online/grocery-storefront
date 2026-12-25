import type { Metadata } from "next"

import { LookupSection } from "@/features/orders/components/lookup-section"
import { t } from "@/locales"

export const metadata: Metadata = { title: t.order.lookup.title }

export default function OrdersPage() {
  return (
    <div className="page-frame flex flex-col gap-6 py-6 lg:py-8">
      <LookupSection />
    </div>
  )
}
