import { ORDERS_HREF } from "@/lib/routes"

/** Máy khách nhớ đơn 24 giờ (DESIGN.md Phần 3, câu 15). */
const MAX_AGE_SECONDS = 24 * 60 * 60

/**
 * Cookie giữ số điện thoại của một đơn, để mở lại trang đơn mà không đưa số lên đường dẫn. Mỗi đơn một cookie, chỉ gửi
 * tới các trang đơn hàng. `secure` tắt khi chạy dev, như cookie giỏ.
 */
export function orderCookie(code: string, secure: boolean) {
  return {
    name: secure ? `__Secure-don_${code}` : `don-dev_${code}`,
    options: {
      httpOnly: true,
      secure,
      sameSite: "lax",
      path: ORDERS_HREF,
      maxAge: MAX_AGE_SECONDS,
    },
  } as const
}
