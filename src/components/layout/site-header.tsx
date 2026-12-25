import Link from "next/link"

import { CartLink } from "@/features/cart/components/cart-link"
import { ORDERS_HREF } from "@/lib/routes"
import { t } from "@/locales"

/** Đầu trang dính khi cuộn (DESIGN.md 2.3). */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-10 border-b border-hairline bg-canvas">
      <div className="page-frame flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex h-11 items-center rounded-sm text-section-title text-brand-600"
        >
          {t.app.name}
        </Link>
        <div className="flex items-center gap-4 sm:gap-6">
          {/* Màn hình hẹp không đủ chỗ: chân trang luôn có liên kết này. */}
          <Link
            href={ORDERS_HREF}
            className="hidden h-11 items-center rounded-sm text-body-strong hover:underline min-[26rem]:inline-flex"
          >
            {t.order.lookup.link}
          </Link>
          <CartLink />
        </div>
      </div>
    </header>
  )
}
