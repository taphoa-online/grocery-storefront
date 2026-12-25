"use client"

import { unstable_isUnrecognizedActionError } from "next/navigation"
import { useLayoutEffect, useRef, useSyncExternalStore } from "react"

import {
  STALE_PAGE_FAILURE,
  UNKNOWN_FAILURE,
} from "@/features/cart/lib/cart-failure"
import type { Cart, CartResult } from "@/features/cart/types"

/*
 * Giỏ mới nhất mà tab này biết, dùng chung cho đầu trang, trang sản phẩm và trang giỏ. Cần vì Next giữ nguyên trang đã
 * rời đi: bấm "quay lại" về trang giỏ không tải lại dữ liệu. Chỉ ghi từ trình duyệt; ở server luôn trống.
 */
let current: { cart: Cart | null; itemCount: number | null } = {
  cart: null,
  itemCount: null,
}
const listeners = new Set<() => void>()

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

function publish(next: typeof current) {
  current = next
  for (const listener of listeners) listener()
}

export function publishCart(cart: Cart) {
  publish({ cart, itemCount: cart.itemCount })
}

/** Đặt hàng xong thì backend đã làm trống giỏ. */
export function clearCart() {
  publishCart({
    items: [],
    itemCount: 0,
    totalQuantity: 0,
    subtotal: 0,
    readyToCheckout: false,
    expiresAt: null,
  })
}

/** Số món tải riêng cho đầu trang. Bỏ qua khi đã có cả giỏ: số này có thể được đọc trước lần sửa vừa rồi. */
export function publishItemCount(itemCount: number) {
  if (current.cart === null) publish({ cart: null, itemCount })
}

export function useItemCount(): number | null {
  return useSyncExternalStore(
    subscribe,
    () => current.itemCount,
    () => null
  )
}

/** Giỏ để hiển thị: bản mới nhất giữa dữ liệu máy chủ gửi kèm trang và kết quả thao tác sau đó. */
export function useCart(fromServer: Cart): Cart {
  const seen = useRef<Cart>(null)
  // Trang được hiện lại thì effect chạy lại với dữ liệu cũ: so với bản đã thấy để không ghi đè giỏ mới hơn.
  useLayoutEffect(() => {
    if (seen.current === fromServer) return
    seen.current = fromServer
    publishCart(fromServer)
  }, [fromServer])
  const cart = useSyncExternalStore(
    subscribe,
    () => current.cart,
    () => null
  )
  return cart ?? fromServer
}

/** Chờ Server Action của giỏ, đổi lỗi mạng thành kết quả và cập nhật giỏ dùng chung. Không bao giờ ném. */
export async function settleCart(
  action: Promise<CartResult>
): Promise<CartResult> {
  let result: CartResult
  try {
    result = await action
  } catch (error) {
    const failure = unstable_isUnrecognizedActionError(error)
      ? STALE_PAGE_FAILURE
      : UNKNOWN_FAILURE
    return { ok: false, failure, cart: null }
  }
  if (result.cart) publishCart(result.cart)
  return result
}
