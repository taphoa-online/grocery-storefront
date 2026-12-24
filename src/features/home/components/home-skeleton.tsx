import { gridItemClass, GRID } from "@/features/products/lib/grid-class"
import { HOME_SECTION_SIZE } from "@/features/home/lib/home-sections"
import { t } from "@/locales"

/** Khung giữ chỗ đúng hình dải danh mục và mục hàng đầu tiên (DESIGN.md 2.7). */
export function HomeSkeleton() {
  return (
    <div role="status" className="flex flex-col gap-8 lg:gap-12">
      <span className="sr-only">{t.common.loading}</span>
      <div aria-hidden className="motion-safe:animate-pulse">
        <div className="flex gap-2 overflow-hidden py-1">
          {Array.from({ length: 4 }, (_, i) => (
            <div
              key={i}
              className="h-11 w-28 shrink-0 rounded-pill bg-surface-2"
            />
          ))}
        </div>
      </div>
      <div
        aria-hidden
        className="flex flex-col gap-4 motion-safe:animate-pulse"
      >
        <div className="my-2 h-7 w-40 rounded-sm bg-surface-2" />
        <div className={GRID}>
          {Array.from({ length: HOME_SECTION_SIZE }, (_, i) => (
            <div key={i} className={gridItemClass(i, true)}>
              <div className="aspect-square rounded-lg bg-surface-2" />
              <div className="mt-2 h-14 rounded-sm bg-surface-2" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
