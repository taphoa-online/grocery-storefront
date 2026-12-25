import { t } from "@/locales"

const BLOCK = "rounded-md bg-surface-2 motion-safe:animate-pulse"

export function OrderSkeleton() {
  return (
    <div role="status" className="flex flex-col gap-6">
      <span className="sr-only">{t.common.loading}</span>
      <div aria-hidden className={`${BLOCK} h-8 w-64 max-w-full`} />
      <div aria-hidden className={`${BLOCK} h-6 w-32`} />
      <div aria-hidden className={`${BLOCK} h-60`} />
    </div>
  )
}
