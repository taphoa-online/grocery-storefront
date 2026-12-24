import type { Metadata } from "next"

import { PageShell } from "@/components/layout/page-shell"
import { SiteFooter } from "@/components/layout/site-footer"
import { NotFoundMessage } from "@/components/patterns/not-found-message"
import { t } from "@/locales"

export const metadata: Metadata = { title: t.notFound.title }

/** Đường dẫn không khớp trang nào. */
export default function NotFound() {
  return (
    <PageShell footer={<SiteFooter />}>
      <NotFoundMessage />
    </PageShell>
  )
}
