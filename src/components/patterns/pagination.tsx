import Link from "next/link"

import { paginationItems } from "@/lib/pagination"
import { t } from "@/locales"

const CELL =
  "inline-flex h-11 min-w-11 items-center justify-center rounded-pill px-2 text-body-strong tabular-nums"

function Step({
  href,
  label,
  symbol,
}: {
  href: string | null
  label: string
  symbol: string
}) {
  // Không có trang để tới thì ẩn hẳn khỏi trình đọc màn hình, chỉ giữ chỗ để các số không xê dịch.
  if (href === null)
    return (
      <span aria-hidden className={`${CELL} opacity-50`}>
        {symbol}
      </span>
    )
  return (
    <Link
      href={href}
      aria-label={label}
      className={`${CELL} hover:bg-surface-2`}
    >
      {symbol}
    </Link>
  )
}

/** Phân trang bằng liên kết thật (DESIGN.md 2.5): mở tab mới, gửi cho người khác được. Một trang thì ẩn. */
export function Pagination({
  page,
  totalPages,
  hrefOf,
}: {
  page: number
  totalPages: number
  hrefOf: (page: number) => string
}) {
  if (totalPages <= 1) return null
  return (
    <nav aria-label={t.common.pagination.label}>
      <ul className="flex flex-wrap items-center justify-center gap-1">
        <li>
          <Step
            href={page > 1 ? hrefOf(page - 1) : null}
            label={t.common.pagination.previous}
            symbol="‹"
          />
        </li>
        {paginationItems(page, totalPages).map((item) => (
          <li key={item}>
            {typeof item === "number" ? (
              <Link
                href={hrefOf(item)}
                aria-label={t.common.pagination.page(item)}
                aria-current={item === page ? "page" : undefined}
                className={`${CELL} hover:bg-surface-2 aria-[current=page]:bg-brand-100 aria-[current=page]:text-brand-800`}
              >
                {item}
              </Link>
            ) : (
              <span aria-hidden className="px-1 text-ink-2">
                …
              </span>
            )}
          </li>
        ))}
        <li>
          <Step
            href={page < totalPages ? hrefOf(page + 1) : null}
            label={t.common.pagination.next}
            symbol="›"
          />
        </li>
      </ul>
    </nav>
  )
}
