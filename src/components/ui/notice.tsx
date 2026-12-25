import type { ReactNode } from "react"

const TONES = {
  success: "bg-success-bg text-success-fg",
  warning: "bg-warning-bg text-warning-fg",
  danger: "bg-danger-bg text-danger-fg",
  info: "bg-info-bg text-info-fg",
} as const

export type NoticeTone = keyof typeof TONES

/** Khối thông báo cạnh chỗ vừa thao tác (DESIGN.md 2.5). Hiện ra thì trình đọc màn hình đọc ngay. */
export function Notice({
  tone,
  children,
}: {
  tone: NoticeTone
  children: ReactNode
}) {
  return (
    <div
      role={tone === "danger" ? "alert" : "status"}
      className={`flex flex-col items-start gap-1 rounded-md px-4 py-3 text-body wrap-anywhere ${TONES[tone]}`}
    >
      {children}
    </div>
  )
}
