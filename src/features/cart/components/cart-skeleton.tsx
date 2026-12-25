import { t } from "@/locales"

const BLOCK = "rounded-md bg-surface-2 motion-safe:animate-pulse"

export function CartSkeleton() {
  return (
    <div role="status" className="flex flex-col">
      <span className="sr-only">{t.common.loading}</span>
      {[0, 1, 2].map((row) => (
        <div
          key={row}
          aria-hidden
          className="grid grid-cols-[5rem_minmax(0,1fr)] gap-x-4 border-b border-hairline py-4"
        >
          <div className={`${BLOCK} aspect-square`} />
          <div className="flex flex-col gap-2">
            <div className={`${BLOCK} h-6 w-3/4`} />
            <div className={`${BLOCK} h-5 w-1/3`} />
            <div className={`${BLOCK} h-11 w-1/2`} />
          </div>
        </div>
      ))}
    </div>
  )
}
