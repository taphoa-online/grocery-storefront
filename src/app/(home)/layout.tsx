import { connection } from "next/server"
import { Suspense } from "react"

import { PageShell } from "@/components/layout/page-shell"
import { SiteFooter } from "@/components/layout/site-footer"
import { CategoryFooter } from "@/features/categories/components/category-footer"

/** Trang chủ có sẵn từ lúc build, khi chưa chắc có backend → đọc danh mục lúc có người xem. */
async function RequestTimeFooter() {
  await connection()
  return <CategoryFooter />
}

export default function HomeLayout({ children }: LayoutProps<"/">) {
  return (
    <PageShell
      footer={
        <Suspense fallback={<SiteFooter />}>
          <RequestTimeFooter />
        </Suspense>
      }
    >
      {children}
    </PageShell>
  )
}
