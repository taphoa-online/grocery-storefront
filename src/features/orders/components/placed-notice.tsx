"use client"

import { useEffect, useSyncExternalStore } from "react"

import { Notice } from "@/components/ui/notice"
import { t } from "@/locales"

let placedCode: string | null = null

/** Gọi ngay trước khi chuyển từ trang thanh toán sang trang đơn. */
export function announcePlaced(code: string) {
  placedCode = code
}

const noSubscription = () => () => {}

/** "Đặt hàng thành công", chỉ hiện ở lần đầu mở trang đơn ngay sau khi đặt. */
export function PlacedNotice({ code }: { code: string }) {
  const placed = useSyncExternalStore(
    noSubscription,
    () => placedCode === code,
    () => false
  )
  useEffect(
    () => () => {
      placedCode = null
    },
    []
  )
  if (!placed) return null
  return (
    <Notice tone="success">
      <p>{t.order.placed}</p>
    </Notice>
  )
}
