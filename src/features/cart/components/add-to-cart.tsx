"use client"

import Link from "next/link"
import { useLayoutEffect, useRef, useState } from "react"

import { buttonClass } from "@/components/ui/button"
import { Notice } from "@/components/ui/notice"
import { QuantityInput } from "@/components/ui/quantity-input"
import { addToCart } from "@/features/cart/actions"
import { settleCart } from "@/features/cart/cart-store"
import { cartErrorMessage } from "@/features/cart/lib/cart-error-message"
import { findPriceChange } from "@/features/cart/lib/price-change"
import type { CartResult } from "@/features/cart/types"
import { formatVnd } from "@/lib/money"
import { CART_HREF } from "@/lib/routes"
import { t } from "@/locales"

type Props = {
  slug: string
  name: string
  /** Giá đang hiện trên trang, có thể cũ vài phút. */
  price: number
  inStock: boolean
}

/** Ô số lượng và nút "Thêm vào giỏ" (DESIGN.md Phần 3, câu 5 và 12). */
export function AddToCart({ slug, name, price, inStock }: Props) {
  const [quantity, setQuantity] = useState(1)
  const [pending, setPending] = useState(false)
  const [result, setResult] = useState<CartResult | null>(null)
  /** Giữ nguyên tới khi biết chắc kết quả, để gửi lại không bị cộng hai lần. */
  const idempotencyKey = useRef<string>(null)
  const unknown = result?.ok === false && result.failure.outcomeUnknown

  // Next giữ trạng thái trang đã rời đi: quay lại sau thì không còn thấy câu "Đã thêm" cũ.
  useLayoutEffect(() => () => setResult((last) => (last?.ok ? null : last)), [])

  async function add() {
    idempotencyKey.current ??= crypto.randomUUID()
    setPending(true)
    const next = await settleCart(
      addToCart({ slug, quantity, idempotencyKey: idempotencyKey.current })
    )
    if (next.ok || !next.failure.outcomeUnknown) idempotencyKey.current = null
    if (next.ok) setQuantity(1)
    setResult(next)
    setPending(false)
  }

  return (
    <>
      {result && !pending && <Result {...{ result, slug, price }} />}
      <div className="flex gap-3">
        {inStock && (
          <QuantityInput
            name={name}
            value={quantity}
            onChange={setQuantity}
            // Chưa rõ kết quả thì phải gửi lại đúng số lượng cũ.
            disabled={pending || unknown}
          />
        )}
        <button
          type="button"
          className={`${buttonClass("primary")} flex-1`}
          disabled={!inStock || pending}
          onClick={add}
        >
          {pending
            ? t.cart.adding
            : unknown
              ? t.common.retry
              : t.cart.addToCart}
        </button>
      </div>
    </>
  )
}

function Result({
  result,
  slug,
  price,
}: {
  result: CartResult
  slug: string
  price: number
}) {
  if (!result.ok)
    return (
      <Notice tone={result.failure.outcomeUnknown ? "warning" : "danger"}>
        <p>{cartErrorMessage(result.failure, "add", t.cart.error)}</p>
      </Notice>
    )
  const newPrice = findPriceChange(result.cart, slug, price)
  return (
    <Notice tone={newPrice === null ? "success" : "warning"}>
      <p>{t.cart.added}</p>
      {newPrice !== null && <p>{t.cart.priceNow(formatVnd(newPrice))}</p>}
      <Link
        href={CART_HREF}
        className="inline-flex min-h-11 items-center rounded-sm text-body-strong underline"
      >
        {t.cart.view}
      </Link>
    </Notice>
  )
}
