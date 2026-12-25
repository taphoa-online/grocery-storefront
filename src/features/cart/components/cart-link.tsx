"use client"

import Link from "next/link"
import { useEffect } from "react"

import { publishItemCount, useItemCount } from "@/features/cart/cart-store"
import { CART_HREF, CART_ITEM_COUNT_HREF } from "@/lib/routes"
import { t } from "@/locales"

/** Tải số món từ trình duyệt: trang hàng dựng sẵn cho mọi khách nên không đọc được cookie. Lỗi thì không hiện số. */
async function loadItemCount(signal: AbortSignal) {
  try {
    const response = await fetch(CART_ITEM_COUNT_HREF, { signal })
    if (!response.ok) return
    const body: { itemCount: number } = await response.json()
    publishItemCount(body.itemCount)
  } catch {
    // Mất mạng hoặc rời trang.
  }
}

export function CartLink() {
  const itemCount = useItemCount()
  useEffect(() => {
    const controller = new AbortController()
    void loadItemCount(controller.signal)
    return () => controller.abort()
  }, [])
  return (
    <Link
      href={CART_HREF}
      aria-label={itemCount ? t.cart.linkWithCount(itemCount) : undefined}
      className="inline-flex h-11 items-center gap-2 rounded-sm text-body-strong hover:underline"
    >
      {t.cart.title}
      {!!itemCount && (
        <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-pill bg-brand-600 px-1.5 text-caption text-canvas tabular-nums">
          {itemCount}
        </span>
      )}
    </Link>
  )
}
