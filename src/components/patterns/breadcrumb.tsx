import Link from "next/link"

import { t } from "@/locales"

/** Đường dẫn phân cấp. `lastIsCurrent`: mục cuối là trang đang xem, không phải liên kết. */
export function Breadcrumb({
  items,
  lastIsCurrent = false,
}: {
  items: readonly { name: string; href: string }[]
  lastIsCurrent?: boolean
}) {
  return (
    <nav aria-label={t.common.breadcrumb}>
      <ol className="flex flex-wrap items-center gap-x-2 text-body text-ink-2">
        {items.map(({ name, href }, index) => (
          <li key={href} className="flex min-w-0 items-center gap-2">
            {index > 0 && <span aria-hidden>›</span>}
            {lastIsCurrent && index === items.length - 1 ? (
              <span aria-current="page" className="wrap-anywhere text-ink">
                {name}
              </span>
            ) : (
              <Link
                href={href}
                className="inline-flex min-h-11 items-center rounded-sm wrap-anywhere hover:underline"
              >
                {name}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
