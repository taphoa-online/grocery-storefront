import Link from "next/link"

import { StatusMessage } from "@/components/patterns/status-message"
import { buttonClass } from "@/components/ui/button"
import { HOME_HREF } from "@/lib/routes"
import { t } from "@/locales"

export function NotFoundMessage() {
  return (
    <StatusMessage
      title={t.notFound.title}
      description={t.notFound.description}
    >
      <Link href={HOME_HREF} className={buttonClass("primary")}>
        {t.common.backHome}
      </Link>
    </StatusMessage>
  )
}
