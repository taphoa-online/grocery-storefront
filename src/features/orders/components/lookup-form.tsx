"use client"

import { useRouter } from "next/navigation"
import { useRef, useState, type SubmitEvent } from "react"

import { buttonClass } from "@/components/ui/button"
import { Notice } from "@/components/ui/notice"
import { TextField } from "@/components/ui/text-field"
import { findOrder } from "@/features/orders/actions"
import { rejectedAction } from "@/features/orders/lib/rejected-action"
import {
  validateLookup,
  type LookupInput,
} from "@/features/orders/lib/validate-lookup"
import type { OrderFailure } from "@/features/orders/types"
import { orderHref } from "@/lib/routes"
import { t } from "@/locales"

/** Tra cứu đơn bằng mã đơn và số điện thoại. */
export function LookupForm({ code: initialCode = "" }: { code?: string }) {
  const router = useRouter()
  const form = useRef<HTMLFormElement>(null)
  const [values, setValues] = useState<LookupInput>({
    code: initialCode,
    phone: "",
  })
  const [invalid, setInvalid] = useState<(keyof LookupInput)[]>([])
  const [failure, setFailure] = useState<OrderFailure | null>(null)
  const [pending, setPending] = useState(false)

  async function submit(event: SubmitEvent) {
    event.preventDefault()
    if (pending) return
    const parsed = validateLookup(values)
    setInvalid(parsed.ok ? [] : parsed.invalid)
    setFailure(null)
    if (!parsed.ok) {
      const first = form.current?.elements.namedItem(parsed.invalid[0])
      if (first instanceof HTMLElement) first.focus()
      return
    }
    setPending(true)
    try {
      const result = await findOrder(parsed.value)
      if (result.ok) {
        // Next giữ trạng thái trang đã rời đi: xoá để người dùng máy sau không thấy số điện thoại.
        setValues({ code: "", phone: "" })
        router.push(orderHref(result.code))
      } else setFailure(result.failure)
    } catch (error) {
      setFailure(rejectedAction(error))
    }
    setPending(false)
  }

  const field = (name: keyof LookupInput) => ({
    name,
    value: values[name],
    error: invalid.includes(name) ? t.order.lookup.invalid[name] : null,
    onChange: (event: { target: { value: string } }) => {
      const { value } = event.target
      setValues((last) => ({ ...last, [name]: value }))
      setInvalid((last) => last.filter((item) => item !== name))
    },
  })

  return (
    <form
      ref={form}
      onSubmit={submit}
      noValidate
      className="flex max-w-120 flex-col gap-4"
    >
      <TextField
        label={t.order.code}
        autoComplete="off"
        autoCapitalize="characters"
        spellCheck={false}
        {...field("code")}
      />
      <TextField
        label={t.order.phone}
        type="tel"
        autoComplete="tel"
        {...field("phone")}
      />
      {failure && (
        <Notice tone="danger">
          <p>
            {failure === "failed"
              ? t.order.lookup.failed
              : t.order.error[failure]}
          </p>
        </Notice>
      )}
      <button
        type="submit"
        className={`${buttonClass("primary")} sm:self-start`}
        disabled={pending}
      >
        {pending ? t.order.lookup.pending : t.order.lookup.submit}
      </button>
    </form>
  )
}
