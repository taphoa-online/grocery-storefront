import type { Metadata } from "next"
import Link from "next/link"

import { StatusMessage } from "@/components/patterns/status-message"
import { buttonClass } from "@/components/ui/button"
import { t } from "@/locales"

export const metadata: Metadata = { title: t.notFound.title }

export default function NotFound() {
  return (
    <StatusMessage
      title={t.notFound.title}
      description={t.notFound.description}
    >
      <Link href="/" className={buttonClass("primary")}>
        {t.common.backHome}
      </Link>
    </StatusMessage>
  )
}
