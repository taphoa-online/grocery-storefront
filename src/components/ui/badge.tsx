import type { ReactNode } from "react"

const TONES = {
  success: "bg-success-bg text-success-fg",
  warning: "bg-warning-bg text-warning-fg",
  info: "bg-info-bg text-info-fg",
  neutral: "bg-neutral-bg text-neutral-fg",
} as const

/** Nhãn trạng thái, vd. "Hết hàng". */
export function Badge({
  tone,
  children,
}: {
  tone: keyof typeof TONES
  children: ReactNode
}) {
  return (
    <span
      className={`inline-flex rounded-pill px-2 py-0.5 text-caption whitespace-nowrap ${TONES[tone]}`}
    >
      {children}
    </span>
  )
}
