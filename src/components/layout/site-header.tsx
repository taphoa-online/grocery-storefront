import Link from "next/link"

import { t } from "@/locales"

/** Đầu trang dính khi cuộn (DESIGN.md 2.3). Liên kết danh mục thêm khi có trang danh mục. */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-10 border-b border-hairline bg-canvas">
      <div className="page-frame flex h-16 items-center">
        <Link
          href="/"
          className="inline-flex h-11 items-center rounded-sm text-section-title text-brand-600"
        >
          {t.app.name}
        </Link>
      </div>
    </header>
  )
}
