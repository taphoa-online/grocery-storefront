import { t } from "@/locales"

/** Trang tạm: nội dung trang chủ làm ở tính năng trang chủ, danh mục, chi tiết sản phẩm. */
export default function HomePage() {
  return (
    <div className="page-frame flex flex-col gap-2 py-12 lg:py-16">
      <h1 className="text-display-sm sm:text-display">{t.app.name}</h1>
      <p className="text-ink-2">{t.home.preparing}</p>
    </div>
  )
}
