import Link from "next/link"

import { categoryHref } from "@/lib/routes"
import { t } from "@/locales"

/**
 * Chân trang (DESIGN.md Phần 3, câu 3): tên cửa hàng và danh mục gốc. Không có danh mục thì chỉ hiện tên.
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
        <p>{t.app.name}</p>
      </div>
    </footer>
  )
}
