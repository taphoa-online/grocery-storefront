"use client"

import { inter } from "@/app/fonts"
import { LoadError } from "@/components/patterns/load-error"
import { t } from "@/locales"
import "./globals.css"

/** Lỗi ngay trong layout gốc: trang này thay cả layout nên tự có html, body, font và CSS. */
export default function GlobalError({
  error,
  retry,
}: {
  error: unknown
  retry: () => void
}) {
  return (
    <html lang="vi" className={inter.variable}>
      <body>
        <title>{t.loadError.title}</title>
        <main>
          <LoadError error={error} retry={retry} />
        </main>
      </body>
    </html>
  )
}
