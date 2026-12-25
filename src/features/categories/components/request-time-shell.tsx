import { connection } from "next/server"
import { Suspense, type ReactNode } from "react"

import { PageShell } from "@/components/layout/page-shell"
import { SiteFooter } from "@/components/layout/site-footer"
import { CategoryFooter } from "@/features/categories/components/category-footer"

async function RequestTimeFooter() {
  await connection()
  return <CategoryFooter />
}

/**
 * Khung của trang có sẵn từ lúc build, khi chưa chắc có backend → đọc danh mục cho chân trang lúc có người xem. Không
 * dùng cho trang `ensureStatic` (CLAUDE.md).
 */
export function RequestTimeShell({ children }: { children: ReactNode }) {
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
