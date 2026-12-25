"use client"

import Link from "next/link"

import { buttonClass } from "@/components/ui/button"
import { Notice } from "@/components/ui/notice"
import { usePendingOrder } from "@/features/checkout/pending-order"
import { CART_HREF, HOME_HREF } from "@/lib/routes"
import { t } from "@/locales"

/** Chưa đặt được: giỏ trống hoặc có món chưa mua được. */
export function CheckoutBlocked({ empty }: { empty: boolean }) {
  // Khách tải lại trang khi chưa biết kết quả mà giỏ đã trống: nhiều khả năng đơn đã tạo.
  const maybePlaced = usePendingOrder() && empty
  return (
    <div className="flex flex-col items-start gap-4 py-6">
      {maybePlaced ? (
        <Notice tone="warning">
          <p>{t.checkout.maybePlaced}</p>
        </Notice>
      ) : (
        <p>{empty ? t.cart.empty : t.checkout.error.cartNotReady}</p>
      )}
      <Link
        href={empty ? HOME_HREF : CART_HREF}
        className={buttonClass(maybePlaced ? "secondary" : "primary")}
      >
        {empty ? t.cart.browse : t.checkout.backToCart}
      </Link>
    </div>
  )
}
