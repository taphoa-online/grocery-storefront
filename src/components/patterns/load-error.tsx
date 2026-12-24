"use client"

import { useTransition } from "react"

import { StatusMessage } from "@/components/patterns/status-message"
import { buttonClass } from "@/components/ui/button"
import { getErrorDigest } from "@/lib/error-digest"
import { t } from "@/locales"

/** Trang lỗi tải, dùng cho error.tsx và global-error.tsx. */
export function LoadError({
  error,
  retry,
}: {
  error: unknown
  retry: () => void
}) {
  const [pending, startTransition] = useTransition()
  return (
    <StatusMessage
      title={t.loadError.title}
      description={t.loadError.description}
      traceId={getErrorDigest(error)}
    >
      <button
        type="button"
        className={buttonClass("primary")}
        disabled={pending}
        onClick={() => startTransition(() => retry())}
      >
        {pending ? t.common.retrying : t.common.retry}
      </button>
    </StatusMessage>
  )
}
