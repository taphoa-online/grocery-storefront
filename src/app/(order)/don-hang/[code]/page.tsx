import type { Metadata } from "next"
import { connection } from "next/server"
import { Suspense } from "react"

import { lookupOrder } from "@/features/orders/api/order-api"
import { readOrderPhone } from "@/features/orders/api/order-session"
import { LookupSection } from "@/features/orders/components/lookup-section"
import { OrderSkeleton } from "@/features/orders/components/order-skeleton"
import { OrderView } from "@/features/orders/components/order-view"
import { parseOrderCode } from "@/features/orders/lib/order-code"
import { api } from "@/lib/api"
import { t } from "@/locales"

export const metadata: Metadata = { title: t.order.title }

type Props = PageProps<"/don-hang/[code]">

async function loadOrder(code: string) {
  const phone = await readOrderPhone(code)
  const found = phone ? await lookupOrder(api, code, phone) : null
  return found?.ok ? { order: found.data, now: Date.now() } : null
}

/** Máy này không nhớ đơn, mã sai hoặc đơn không còn → form tra cứu, không nói rõ là trường hợp nào. */
async function OrderContent({ params }: Pick<Props, "params">) {
  await connection()
  const code = parseOrderCode((await params).code)
  if (!code) return <LookupSection />
  const loaded = await loadOrder(code)
  if (!loaded) return <LookupSection code={code} />
  return <OrderView key={code} {...loaded} />
}

export default function OrderPage({ params }: Props) {
  return (
    <div className="page-frame flex flex-col gap-6 py-6 lg:py-8">
      <Suspense fallback={<OrderSkeleton />}>
        <OrderContent params={params} />
      </Suspense>
    </div>
  )
}
