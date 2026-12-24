import type { ReactNode } from "react"

import { t } from "@/locales"

/** Khối thông báo cả trang: lỗi tải, không tìm thấy (DESIGN.md 2.7). `children` là nút hành động. */
export function StatusMessage({
  title,
  description,
  traceId = null,
  children,
}: {
  title: string
  description: string
  traceId?: string | null
  children: ReactNode
}) {
  return (
    <div className="page-frame flex flex-col items-start gap-6 py-12 lg:py-16">
      <div className="flex flex-col gap-2">
        <h1 className="text-page-title">{title}</h1>
        <p className="text-ink-2">{description}</p>
      </div>
      {children}
      {traceId && (
        <p className="text-caption break-all text-ink-2 select-all">
          {t.common.traceId(traceId)}
        </p>
      )}
    </div>
  )
}
