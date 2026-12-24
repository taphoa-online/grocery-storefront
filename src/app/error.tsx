"use client"

import { PageShell } from "@/components/layout/page-shell"
import { SiteFooter } from "@/components/layout/site-footer"
import { LoadError } from "@/components/patterns/load-error"

/** Lỗi ngoài hai nhóm trang (vd. trong layout của nhóm). */
export default function RootError(props: {
  error: unknown
  retry: () => void
}) {
  return (
    <PageShell footer={<SiteFooter />}>
      <LoadError {...props} />
    </PageShell>
  )
}
