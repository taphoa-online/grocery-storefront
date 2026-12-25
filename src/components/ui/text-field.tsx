import { useId, type ComponentProps } from "react"

import { t } from "@/locales"

const CONTROL =
  "w-full rounded-md border bg-canvas px-3 disabled:bg-surface-2 disabled:text-ink-2"

type Shared = {
  label: string
  error?: string | null
  /** Ô không bắt buộc thì ghi rõ cạnh nhãn. */
  optional?: boolean
}

type Props = Shared &
  (
    | ({ multiline?: false } & ComponentProps<"input">)
    | ({ multiline: true } & ComponentProps<"textarea">)
  )

/** Ô nhập có nhãn và câu lỗi (DESIGN.md 2.5). */
export function TextField({
  label,
  error,
  optional,
  multiline,
  ...props
}: Props) {
  const id = useId()
  const errorId = `${id}-error`
  const shared = {
    id,
    required: !optional,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errorId : undefined,
  }
  const border = error ? "border-danger-strong" : "border-border-input"
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-body-strong">
        {label}
        {optional && (
          <span className="text-caption text-ink-2"> {t.common.optional}</span>
        )}
      </label>
      {multiline ? (
        <textarea
          rows={3}
          {...(props as ComponentProps<"textarea">)}
          {...shared}
          className={`${CONTROL} py-2.5 ${border}`}
        />
      ) : (
        <input
          type="text"
          {...(props as ComponentProps<"input">)}
          {...shared}
          className={`${CONTROL} h-11 ${border}`}
        />
      )}
      {error && (
        <p id={errorId} className="text-body text-danger-fg">
          {error}
        </p>
      )}
    </div>
  )
}
