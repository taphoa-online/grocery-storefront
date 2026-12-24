import { t } from "@/locales"

/** Chân trang. Địa chỉ, điện thoại, chính sách: chờ BA (DESIGN.md Phần 3, câu 3). */
export function SiteFooter() {
  return (
    <footer className="border-t border-hairline">
      <p className="page-frame py-8 text-caption text-ink-2">{t.app.name}</p>
    </footer>
  )
}
