"use client"

import { useSyncExternalStore } from "react"

/*
 * Dấu "đang chờ kết quả đặt hàng", còn lại khi khách tải lại trang giữa chừng. Chỉ là một dấu, không chứa thông tin của
 * khách. Trình duyệt chặn sessionStorage thì bỏ qua.
 */
const KEY = "pending-order"

export function markPendingOrder(pending: boolean) {
  try {
    if (pending) sessionStorage.setItem(KEY, "1")
    else sessionStorage.removeItem(KEY)
  } catch {}
}

function read(): boolean {
  try {
    return sessionStorage.getItem(KEY) !== null
  } catch {
    return false
  }
}

const noSubscription = () => () => {}

export function usePendingOrder(): boolean {
  return useSyncExternalStore(noSubscription, read, () => false)
}
