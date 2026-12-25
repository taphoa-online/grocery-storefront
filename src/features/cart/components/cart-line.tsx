"use client"

import Link from "next/link"
import { useEffect, useEffectEvent, useRef, useState } from "react"

import { ProductImage } from "@/components/patterns/product-image"
import { Notice } from "@/components/ui/notice"
import { QuantityInput } from "@/components/ui/quantity-input"
import { changeQuantity, removeFromCart } from "@/features/cart/actions"
import { settleCart } from "@/features/cart/cart-store"
import {
  cartErrorMessage,
  type CartAction,
} from "@/features/cart/lib/cart-error-message"
import { cartLineView } from "@/features/cart/lib/cart-line-view"
import type { CartFailure, CartItem, CartResult } from "@/features/cart/types"
import { formatVnd } from "@/lib/money"
import { productHref } from "@/lib/routes"
import { t } from "@/locales"

/** Chờ khách bấm xong rồi mới gửi: bấm "+" năm lần chỉ gửi một lần. */
const SAVE_DELAY_MS = 500

const TEXT_BUTTON =
  "inline-flex min-h-11 min-w-11 cursor-pointer items-center rounded-sm text-body-strong underline disabled:cursor-not-allowed disabled:opacity-50"

/**
 * Một món trong giỏ (DESIGN.md 2.5). `onGone`: món vừa biến khỏi giỏ, kèm câu báo cho khách. `onUnsaved`: món có thay
 * đổi mà giỏ chưa ghi nhận.
 */
export function CartLine({
  item,
  onGone,
  onUnsaved,
}: {
  item: CartItem
  onGone: (message: string) => void
  onUnsaved: (slug: string, unsaved: boolean) => void
}) {
  const { slug, name } = item
  const { linked, editable, problem, oldPrice } = cartLineView(item)
  /** Số khách vừa chọn mà giỏ chưa ghi nhận. */
  const [draft, setDraft] = useState<number | null>(null)
  const [removing, setRemoving] = useState(false)
  const [failed, setFailed] = useState<{
    failure: CartFailure
    action: CartAction
  } | null>(null)
  const waiting = useRef<{ timer: number; quantity: number }>(null)
  /** Tăng sau mỗi lần sửa, để kết quả của lần gửi trước không đè lên số mới chọn. */
  const edit = useRef(0)

  const unsaved = draft !== null || removing
  useEffect(() => {
    onUnsaved(slug, unsaved)
    return () => onUnsaved(slug, false)
  }, [onUnsaved, slug, unsaved])

  function cancelWaiting() {
    if (waiting.current) window.clearTimeout(waiting.current.timer)
    waiting.current = null
  }

  function finish(result: CartResult, action: CartAction) {
    if (!result.ok) setFailed({ failure: result.failure, action })
    if (result.cart && !result.cart.items.some((i) => i.slug === slug))
      onGone(
        result.ok
          ? t.cart.removed(name)
          : cartErrorMessage(result.failure, action, t.cart.error)
      )
  }

  async function save(quantity: number) {
    cancelWaiting()
    const thisEdit = ++edit.current
    setDraft(quantity)
    setFailed(null)
    const result = await settleCart(changeQuantity(slug, quantity))
    if (thisEdit !== edit.current) return
    // Chưa rõ kết quả thì giữ số khách chọn để bấm "Thử lại".
    if (result.ok || !result.failure.outcomeUnknown) setDraft(null)
    finish(result, "update")
  }

  function choose(quantity: number) {
    cancelWaiting()
    edit.current++
    setDraft(quantity)
    setFailed(null)
    const timer = window.setTimeout(() => save(quantity), SAVE_DELAY_MS)
    waiting.current = { timer, quantity }
  }

  async function remove() {
    cancelWaiting()
    edit.current++
    setDraft(null)
    setFailed(null)
    setRemoving(true)
    const result = await settleCart(removeFromCart(slug))
    setRemoving(false)
    finish(result, "remove")
  }

  // Rời trang khi chưa hết thời gian chờ → gửi ngay, không mất số vừa chọn.
  const flush = useEffectEvent(() => {
    if (waiting.current) void save(waiting.current.quantity)
  })
  useEffect(() => () => flush(), [])

  const max = failed?.failure.max ?? 0
  return (
    <li className="grid grid-cols-[5rem_minmax(0,1fr)] gap-x-4 border-b border-hairline py-4">
      <ProductImage url={item.imageUrl} alt="" sizes="80px" />
      <div className="flex flex-col gap-2">
        {linked ? (
          <Link
            href={productHref(slug)}
            className="rounded-sm wrap-anywhere hover:underline"
          >
            {name}
          </Link>
        ) : (
          <p className="wrap-anywhere">{name}</p>
        )}
        {item.price !== null && (
          <p className="text-body wrap-anywhere text-ink-2">
            {oldPrice !== null && (
              <>
                <span className="sr-only">{t.cart.oldPrice} </span>
                <s>{formatVnd(oldPrice)}</s>{" "}
              </>
            )}
            <span className="text-ink">{formatVnd(item.price)}</span>{" "}
            {t.product.perUnit(item.unit)}
            {oldPrice !== null && (
              <span className="text-warning-fg"> · {t.cart.priceChanged}</span>
            )}
          </p>
        )}
        {failed ? (
          <Notice tone={failed.failure.outcomeUnknown ? "warning" : "danger"}>
            <p>
              {cartErrorMessage(failed.failure, failed.action, t.cart.error)}
            </p>
            {max > 0 && (
              <button
                type="button"
                className={TEXT_BUTTON}
                onClick={() => save(max)}
              >
                {t.cart.changeTo(max)}
              </button>
            )}
            {draft !== null && (
              <button
                type="button"
                className={TEXT_BUTTON}
                onClick={() => save(draft)}
              >
                {t.common.retry}
              </button>
            )}
          </Notice>
        ) : (
          problem && (
            <Notice tone="warning">
              <p>{t.cart.problem[problem]}</p>
            </Notice>
          )
        )}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          {editable ? (
            <QuantityInput
              name={name}
              value={draft ?? item.quantity}
              onChange={choose}
              disabled={removing}
            />
          ) : (
            <p className="text-body text-ink-2">
              {t.cart.quantityOf(item.quantity)}
            </p>
          )}
          <button
            type="button"
            className={TEXT_BUTTON}
            aria-label={t.cart.removeItem(name)}
            disabled={removing}
            onClick={remove}
          >
            {removing ? t.cart.removing : t.cart.remove}
          </button>
          <p className="ml-auto text-price tabular-nums">
            {draft !== null
              ? !failed && (
                  <span className="text-body text-ink-2">{t.cart.saving}</span>
                )
              : item.lineTotal !== null && formatVnd(item.lineTotal)}
          </p>
        </div>
      </div>
    </li>
  )
}
