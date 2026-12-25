"use client"

import Link from "next/link"
import { useCallback, useLayoutEffect, useRef, useState } from "react"

import { buttonClass } from "@/components/ui/button"
import { Notice } from "@/components/ui/notice"
import { useCart } from "@/features/cart/cart-store"
import { CartLine } from "@/features/cart/components/cart-line"
import type { Cart } from "@/features/cart/types"
import { formatVnd } from "@/lib/money"
import { CHECKOUT_HREF, HOME_HREF } from "@/lib/routes"
import { t } from "@/locales"

/** Danh sách món, bảng tiền và nút "Đặt hàng". */
export function CartView({ cart: fromServer }: { cart: Cart }) {
  const cart = useCart(fromServer)
  const [gone, setGone] = useState<string | null>(null)
  /** Món có thay đổi chưa lưu: khoá nút "Đặt hàng" để trang thanh toán không hiện số cũ. */
  const [unsaved, setUnsaved] = useState<readonly string[]>([])
  const onUnsaved = useCallback((slug: string, isUnsaved: boolean) => {
    setUnsaved((last) => {
      if (last.includes(slug) === isUnsaved) return last
      return isUnsaved ? [...last, slug] : last.filter((s) => s !== slug)
    })
  }, [])
  const goneRef = useRef<HTMLDivElement>(null)

  // Nút vừa bấm mất cùng dòng của nó: đưa focus tới câu báo để người dùng bàn phím không bị đưa về đầu trang.
  useLayoutEffect(() => {
    if (gone !== null) goneRef.current?.focus()
  }, [gone])
  // Next giữ trạng thái trang đã rời đi: quay lại thì không còn câu báo cũ.
  useLayoutEffect(() => () => setGone(null), [])

  return (
    <div className="flex flex-col gap-4">
      {gone !== null && (
        <div ref={goneRef} tabIndex={-1} className="rounded-md outline-none">
          <Notice tone="info">
            <p>{gone}</p>
          </Notice>
        </div>
      )}
      {cart.items.length === 0 ? (
        <div className="flex flex-col items-start gap-4 py-6">
          <p>{t.cart.empty}</p>
          <Link href={HOME_HREF} className={buttonClass("primary")}>
            {t.cart.browse}
          </Link>
        </div>
      ) : (
        <div className="grid gap-x-12 gap-y-8 lg:grid-cols-[minmax(0,1fr)_22.5rem]">
          <ul className="border-t border-hairline">
            {cart.items.map((item) => (
              <CartLine
                key={item.slug}
                item={item}
                onGone={setGone}
                onUnsaved={onUnsaved}
              />
            ))}
          </ul>
          <section
            aria-label={t.cart.summary}
            className="flex flex-col gap-3 lg:sticky lg:top-24 lg:self-start"
          >
            <dl className="flex flex-wrap items-baseline justify-between gap-x-4">
              <dt>{t.cart.subtotal}</dt>
              <dd className="text-price-lg tabular-nums">
                {formatVnd(cart.subtotal)}
              </dd>
            </dl>
            <p className="text-body text-ink-2">{t.cart.shippingExcluded}</p>
            {!cart.readyToCheckout && (
              <Notice tone="warning">
                <p>{t.cart.notReady}</p>
              </Notice>
            )}
            {cart.readyToCheckout && unsaved.length === 0 ? (
              <Link href={CHECKOUT_HREF} className={buttonClass("primary")}>
                {t.checkout.submit}
              </Link>
            ) : (
              <button type="button" disabled className={buttonClass("primary")}>
                {t.checkout.submit}
              </button>
            )}
          </section>
        </div>
      )}
    </div>
  )
}
