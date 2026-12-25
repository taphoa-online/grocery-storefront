import type { Metadata } from "next"
import { Suspense } from "react"

import { fetchCart } from "@/features/cart/api/cart-api"
import { readCartToken } from "@/features/cart/api/cart-session"
import { CartSkeleton } from "@/features/cart/components/cart-skeleton"
import { CartView } from "@/features/cart/components/cart-view"
import { api } from "@/lib/api"
import { t } from "@/locales"

export const metadata: Metadata = { title: t.cart.title }

async function CartContent() {
  return <CartView cart={await fetchCart(api, await readCartToken())} />
}

export default function CartPage() {
  return (
    <div className="page-frame flex flex-col gap-4 py-6 lg:py-8">
      <h1 className="text-page-title">{t.cart.title}</h1>
      <Suspense fallback={<CartSkeleton />}>
        <CartContent />
      </Suspense>
    </div>
  )
}
