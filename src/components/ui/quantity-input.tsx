"use client"

import { useState } from "react"

import { MAX_QUANTITY, MIN_QUANTITY, parseQuantity } from "@/lib/quantity"
import { t } from "@/locales"

const STEP =
  "size-11 shrink-0 cursor-pointer text-section-title hover:bg-surface-2 disabled:cursor-not-allowed disabled:opacity-50"

/** Ô số lượng (DESIGN.md 2.5). Chỉ báo ra ngoài số hợp lệ; số sai trả về số cũ khi rời ô. */
export function QuantityInput({
  value,
  onChange,
  name,
  disabled = false,
}: {
  value: number
  onChange: (value: number) => void
  /** Tên sản phẩm, để trình đọc màn hình phân biệt các ô trong giỏ. */
  name: string
  disabled?: boolean
}) {
  /** Chữ đang gõ, `null` khi không gõ. */
  const [draft, setDraft] = useState<string | null>(null)
  const typed = draft === null ? null : parseQuantity(draft)
  // `value` khác số vừa gõ nghĩa là bên ngoài đã đổi (vd. không đủ hàng nên về số cũ) → bỏ chữ đang gõ.
  const showDraft = draft !== null && (typed === null || typed === value)
  const step = (next: number) => {
    setDraft(null)
    onChange(next)
  }
  return (
    <div
      role="group"
      aria-label={t.quantity.label(name)}
      className="inline-flex h-11 w-fit items-center overflow-hidden rounded-md border border-border-input bg-canvas has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-brand-600"
    >
      <button
        type="button"
        className={`${STEP} rounded-l-md -outline-offset-2`}
        aria-label={t.quantity.decrease}
        disabled={disabled || value <= MIN_QUANTITY}
        onClick={() => step(value - 1)}
      >
        −
      </button>
      <input
        type="text"
        inputMode="numeric"
        autoComplete="off"
        maxLength={2}
        aria-label={t.quantity.input}
        className="h-full w-11 text-center tabular-nums outline-none disabled:opacity-50"
        disabled={disabled}
        value={showDraft ? draft : String(value)}
        onChange={(event) => {
          const text = event.target.value
          setDraft(text)
          const next = parseQuantity(text)
          if (next !== null && next !== value) onChange(next)
        }}
        onBlur={() => setDraft(null)}
      />
      <button
        type="button"
        className={`${STEP} rounded-r-md -outline-offset-2`}
        aria-label={t.quantity.increase}
        disabled={disabled || value >= MAX_QUANTITY}
        onClick={() => step(value + 1)}
      >
        +
      </button>
    </div>
  )
}
