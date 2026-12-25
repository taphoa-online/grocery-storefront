import type { Metadata } from "next"
import { connection } from "next/server"
import { Suspense } from "react"

import { readCartToken } from "@/features/cart/api/cart-session"
import { fetchCheckout } from "@/features/checkout/api/checkout-api"
import { CheckoutForm } from "@/features/checkout/components/checkout-form"
import { OrderSkeleton } from "@/features/orders/components/order-skeleton"
import { api } from "@/lib/api"
import { t } from "@/locales"

export const metadata: Metadata = { title: t.checkout.title }

async function CheckoutContent() {
  await connection()
  return (
    <CheckoutForm checkout={await fetchCheckout(api, await readCartToken())} />
  )
}

export default function CheckoutPage() {
  return (
    <div className="page-frame flex flex-col gap-6 py-6 lg:py-8">
      <h1 className="text-page-title">{t.checkout.title}</h1>
      <Suspense fallback={<OrderSkeleton />}>
        <CheckoutContent />
      </Suspense>
    </div>
  )
}
