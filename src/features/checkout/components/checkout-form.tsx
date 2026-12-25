"use client"

import { unstable_isUnrecognizedActionError, useRouter } from "next/navigation"
import { useEffect, useLayoutEffect, useRef, useState } from "react"
import type { SubmitEvent } from "react"

import { buttonClass } from "@/components/ui/button"
import { Notice } from "@/components/ui/notice"
import { TextField } from "@/components/ui/text-field"
import { clearCart } from "@/features/cart/cart-store"
import { placeOrder } from "@/features/checkout/actions"
import { CheckoutBlocked } from "@/features/checkout/components/checkout-blocked"
import { CheckoutSummary } from "@/features/checkout/components/checkout-summary"
import { PaymentMethods } from "@/features/checkout/components/payment-methods"
import {
  buildOrderPayload,
  resolvePaymentMethod,
} from "@/features/checkout/lib/order-payload"
import {
  toReadyCheckout,
  type ReadyCheckout,
} from "@/features/checkout/lib/ready-checkout"
import {
  FIELD_MAX,
  firstProblem,
  validateCheckout,
} from "@/features/checkout/lib/validate-checkout"
import { markPendingOrder } from "@/features/checkout/pending-order"
import type {
  Checkout,
  CheckoutField,
  CheckoutValues,
  FieldProblem,
  FieldProblems,
  OrderPayload,
  PlaceFailure,
  PlaceResult,
} from "@/features/checkout/types"
import { announcePlaced } from "@/features/orders/components/placed-notice"
import type { PaymentMethod } from "@/features/orders/types"
import { orderHref } from "@/lib/routes"
import { t } from "@/locales"

const EMPTY: CheckoutValues = {
  recipientName: "",
  phone: "",
  addressLine: "",
  ward: "",
  province: "",
  note: "",
}

function problemMessage(field: CheckoutField, problem?: FieldProblem) {
  if (!problem) return null
  if (field === "phone") return t.checkout.phoneInvalid
  if (problem === "tooLong") return t.checkout.tooLong(FIELD_MAX[field])
  return problem === "required"
    ? t.checkout.required[field]
    : t.checkout.badCharacters
}

/**
 * Form đặt hàng. Yêu cầu đã gửi mà chưa rõ kết quả thì khoá form và chỉ cho gửi lại đúng yêu cầu đó, vì đơn có thể đã
 * tạo.
 */
export function CheckoutForm({ checkout }: { checkout: Checkout }) {
  const router = useRouter()
  const form = useRef<HTMLFormElement>(null)
  const [values, setValues] = useState(EMPTY)
  const [chosenMethod, setChosenMethod] = useState<PaymentMethod>("COD")
  const [problems, setProblems] = useState<FieldProblems>({})
  const [failure, setFailure] = useState<PlaceFailure | null>(null)
  const [step, setStep] = useState<"idle" | "sending" | "done">("idle")
  /** Yêu cầu đang gửi hoặc chưa rõ kết quả, kèm bảng giá khách đã xem lúc bấm. */
  const [sent, setSent] = useState<{
    payload: OrderPayload
    checkout: ReadyCheckout
  } | null>(null)
  /** Ô cần focus sau khi form mở khoá. Mỗi lần là một object mới để focus lại được cùng một ô. */
  const [focusOn, setFocusOn] = useState<{ field: CheckoutField } | null>(null)

  const ready = sent?.checkout ?? toReadyCheckout(checkout)
  const editable = ready !== null && sent === null

  useLayoutEffect(() => {
    const element = focusOn && form.current?.elements.namedItem(focusOn.field)
    if (element instanceof HTMLElement) element.focus()
  }, [focusOn])
  // Giỏ còn hàng nghĩa là lần đặt trước (nếu có) không tạo đơn.
  useEffect(() => {
    if (editable) markPendingOrder(false)
  }, [editable])
  // Next giữ trạng thái trang đã rời đi: lần sau vào lại phải thấy form, không phải câu "đã đặt".
  useLayoutEffect(
    () => () => setStep((last) => (last === "done" ? "idle" : last)),
    []
  )

  if (step === "done")
    return (
      <Notice tone="success">
        <p>{t.checkout.opening}</p>
      </Notice>
    )
  if (!ready) return <CheckoutBlocked empty={checkout.items.length === 0} />
  const method = resolvePaymentMethod(chosenMethod, ready.paymentMethods)

  function showProblems(next: FieldProblems) {
    setProblems(next)
    const field = firstProblem(next)
    if (field) setFocusOn({ field })
  }

  async function send(payload: OrderPayload, seen: ReadyCheckout) {
    const retrying = sent !== null
    setSent({ payload, checkout: seen })
    setStep("sending")
    setFailure(null)
    markPendingOrder(true)
    let result: PlaceResult
    try {
      result = await placeOrder(payload)
    } catch (error) {
      const stale = unstable_isUnrecognizedActionError(error)
      result = {
        ok: false,
        failure: stale ? "stalePage" : "unknown",
        fields: {},
      }
    }
    if (result.ok) {
      markPendingOrder(false)
      clearCart()
      setValues(EMPTY)
      setSent(null)
      setStep("done")
      announcePlaced(result.code)
      router.push(orderHref(result.code))
      return
    }
    setStep("idle")
    setFailure(result.failure)
    // Trang cũ thì lần gửi lại chưa tới backend: vẫn chưa biết kết quả của lần đầu.
    if (
      result.failure === "unknown" ||
      (result.failure === "stalePage" && retrying)
    )
      return
    markPendingOrder(false)
    setSent(null)
    showProblems(result.fields)
  }

  function submit(event: SubmitEvent) {
    event.preventDefault()
    if (step === "sending" || !ready) return
    if (sent) return void send(sent.payload, sent.checkout)
    const parsed = validateCheckout(values)
    setFailure(null)
    if (!parsed.ok) return showProblems(parsed.problems)
    setProblems({})
    const order = {
      quoteId: ready.quoteId,
      idempotencyKey: crypto.randomUUID(),
      paymentMethod: method,
    }
    void send(buildOrderPayload(parsed.value, order), ready)
  }

  const field = (name: CheckoutField) => ({
    name,
    label: t.checkout.field[name],
    value: values[name],
    error: problemMessage(name, problems[name]),
    onChange: (event: { target: { value: string } }) => {
      const { value } = event.target
      setValues((last) => ({ ...last, [name]: value }))
      setProblems((last) => ({ ...last, [name]: undefined }))
    },
  })

  return (
    <form
      ref={form}
      onSubmit={submit}
      noValidate
      className="grid gap-x-12 gap-y-8 lg:grid-cols-[minmax(0,40rem)_minmax(0,22.5rem)]"
    >
      <fieldset
        disabled={sent !== null}
        className="flex min-w-0 flex-col gap-8"
      >
        <fieldset className="flex flex-col gap-4">
          <legend className="pb-3 text-section-title">
            {t.order.delivery}
          </legend>
          <TextField {...field("recipientName")} autoComplete="name" />
          <TextField {...field("phone")} type="tel" autoComplete="tel" />
          <TextField {...field("addressLine")} autoComplete="address-line1" />
          <TextField {...field("ward")} autoComplete="address-level2" />
          <TextField {...field("province")} autoComplete="address-level1" />
          <TextField {...field("note")} multiline optional />
          <p className="text-body text-ink-2">{t.checkout.privacy}</p>
        </fieldset>
        <PaymentMethods
          available={ready.paymentMethods}
          value={method}
          onChange={setChosenMethod}
        />
      </fieldset>
      <div className="flex flex-col gap-4 lg:sticky lg:top-24 lg:self-start">
        <CheckoutSummary checkout={ready} />
        {failure && (
          <Notice
            tone={
              failure === "unknown" || failure === "quoteChanged"
                ? "warning"
                : "danger"
            }
          >
            <p>{t.checkout.error[failure]}</p>
          </Notice>
        )}
        <button
          type="submit"
          className={buttonClass("primary")}
          disabled={step === "sending"}
        >
          {step === "sending"
            ? t.checkout.pending
            : sent
              ? t.common.retry
              : t.checkout.submit}
        </button>
      </div>
    </form>
  )
}
