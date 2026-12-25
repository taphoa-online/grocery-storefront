import { encode } from "uqr"

import { qrPath } from "@/features/orders/lib/qr-path"
import type { BankTransfer as Transfer } from "@/features/orders/types"
import { formatDateTime } from "@/lib/date-time"
import { formatVnd } from "@/lib/money"
import { t } from "@/locales"

/** Mã QR vẽ tại máy chủ của mình, không gửi thông tin chuyển khoản cho dịch vụ ngoài (DESIGN.md 2.5). */
function QrCode({ payload }: { payload: string }) {
  const { size, data } = encode(payload, { ecc: "M", border: 4 })
  return (
    <svg
      role="img"
      aria-label={t.order.transfer.qr}
      viewBox={`0 0 ${size} ${size}`}
      shapeRendering="crispEdges"
      className="size-60 shrink-0 bg-canvas text-ink"
    >
      <path d={qrPath(data)} fill="currentColor" />
    </svg>
  )
}

export function BankTransfer({ transfer }: { transfer: Transfer }) {
  const { bankName, accountNumber, accountName, amount, content, dueAt } =
    transfer
  const rows = [
    [t.order.transfer.bank, bankName],
    [t.order.transfer.accountNumber, accountNumber],
    [t.order.transfer.accountName, accountName],
    [t.order.transfer.amount, formatVnd(amount)],
    [t.order.transfer.content, content],
  ]
  return (
    <section className="flex flex-col gap-4 rounded-lg border border-hairline p-4">
      <h2 className="text-section-title">{t.order.transfer.title}</h2>
      <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
        <QrCode payload={transfer.qrPayload} />
        <dl className="flex w-full flex-col gap-2">
          {rows.map(([label, value]) => (
            <div key={label}>
              <dt className="text-caption text-ink-2">{label}</dt>
              {/* Chạm một lần là chọn cả giá trị để sao chép. */}
              <dd className="text-price wrap-anywhere select-all">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <p>{t.order.transfer.keepContent}</p>
      <p>{t.order.transfer.dueAt(formatDateTime(dueAt))}</p>
    </section>
  )
}
