"use client"

import { useLayoutEffect, useRef, useState } from "react"

import { buttonClass } from "@/components/ui/button"
import { Notice } from "@/components/ui/notice"
import { cancelMyOrder } from "@/features/orders/actions"
import { rejectedAction } from "@/features/orders/lib/rejected-action"
import type { OrderFailure } from "@/features/orders/types"
import { t } from "@/locales"

type Step = "idle" | "confirming" | "sending" | "done"

/**
 * Nút huỷ đơn, hỏi lại trước khi huỷ. Vẫn nằm trên trang khi đơn không còn huỷ được, để hiện kết quả của lần bấm vừa
 * rồi.
 */
export function CancelOrder({
  code,
  canCancel,
  waitingTransfer,
}: {
  code: string
  canCancel: boolean
  /** Đang chờ chuyển khoản: nhắc khách đã chuyển tiền thì đừng huỷ. */
  waitingTransfer: boolean
}) {
  const [step, setStep] = useState<Step>("idle")
  const [failure, setFailure] = useState<OrderFailure | null>(null)
  const focusRef = useRef<HTMLDivElement>(null)

  // Nút vừa bấm biến mất: đưa focus tới phần thay chỗ nó.
  useLayoutEffect(() => {
    if (step === "confirming" || step === "done") focusRef.current?.focus()
  }, [step])
  // Next giữ trạng thái trang đã rời đi: quay lại thì bắt đầu lại từ đầu.
  useLayoutEffect(
    () => () => {
      setStep("idle")
      setFailure(null)
    },
    []
  )

  async function cancel() {
    setStep("sending")
    setFailure(null)
    let result: OrderFailure | null
    try {
      result = await cancelMyOrder(code)
    } catch (error) {
      result = rejectedAction(error)
    }
    setFailure(result)
    setStep(
      result === null ? "done" : result === "failed" ? "confirming" : "idle"
    )
  }

  const asking = canCancel && (step === "confirming" || step === "sending")
  return (
    <div className="flex flex-col items-start gap-3">
      {step === "done" && (
        <div ref={focusRef} tabIndex={-1} className="outline-none">
          <Notice tone="success">
            <p>{t.order.cancel.done}</p>
          </Notice>
        </div>
      )}
      {failure && (
        <Notice tone="danger">
          <p>
            {failure === "failed"
              ? t.order.cancel.failed
              : t.order.error[failure]}
          </p>
        </Notice>
      )}
      {canCancel && step === "idle" && (
        <button
          type="button"
          className={buttonClass("secondary")}
          onClick={() => {
            setFailure(null)
            setStep("confirming")
          }}
        >
          {t.order.cancel.open}
        </button>
      )}
      {asking && (
        <div
          ref={focusRef}
          tabIndex={-1}
          role="group"
          aria-label={t.order.cancel.question}
          className="flex flex-col gap-3 outline-none"
        >
          <p className="text-body-strong">{t.order.cancel.question}</p>
          {waitingTransfer && <p>{t.order.cancel.alreadyPaid}</p>}
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              className={buttonClass("danger")}
              disabled={step === "sending"}
              onClick={cancel}
            >
              {step === "sending"
                ? t.order.cancel.pending
                : t.order.cancel.confirm}
            </button>
            <button
              type="button"
              className={buttonClass("secondary")}
              disabled={step === "sending"}
              onClick={() => {
                setFailure(null)
                setStep("idle")
              }}
            >
              {t.order.cancel.keep}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
