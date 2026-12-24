import { connection } from "next/server"
import { Suspense } from "react"

import { HomeContent } from "@/features/home/components/home-content"
import { HomeSkeleton } from "@/features/home/components/home-skeleton"
import { t } from "@/locales"

/** Đọc API lúc có người xem, vì khi build chưa chắc có backend (CLAUDE.md). */
async function RequestTimeContent() {
  await connection()
  return <HomeContent />
}

export default function HomePage() {
  return (
    <div className="page-frame flex flex-col gap-8 py-8 lg:gap-12 lg:py-12">
      <h1 className="text-display-sm sm:text-display">{t.app.name}</h1>
      <Suspense fallback={<HomeSkeleton />}>
        <RequestTimeContent />
      </Suspense>
    </div>
  )
}
