import Link from "next/link"

import { categoryHref, ORDERS_HREF } from "@/lib/routes"
import { t } from "@/locales"

/**
 * Chân trang (DESIGN.md Phần 3, câu 3): danh mục gốc, tra cứu đơn, tên cửa hàng. Không có danh mục thì bỏ phần đó.
 * Địa chỉ, điện thoại, chính sách: chưa có.
 */
export function SiteFooter({
  categories = [],
}: {
  categories?: readonly { name: string; slug: string }[]
}) {
  return (
    <footer className="border-t border-hairline">
      <div className="page-frame flex flex-col gap-4 py-8 text-caption text-ink-2">
        {categories.length > 0 && (
          <nav aria-label={t.footer.categories}>
            <ul className="flex flex-wrap gap-x-6">
              {categories.map(({ name, slug }) => (
                <li key={slug}>
                  <Link
                    href={categoryHref(slug)}
                    className="inline-flex min-h-11 min-w-11 items-center rounded-sm wrap-anywhere hover:underline"
                  >
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
        <Link
          href={ORDERS_HREF}
          className="inline-flex min-h-11 items-center self-start rounded-sm hover:underline"
        >
          {t.order.lookup.link}
        </Link>
        <p>{t.app.name}</p>
      </div>
    </footer>
  )
}
