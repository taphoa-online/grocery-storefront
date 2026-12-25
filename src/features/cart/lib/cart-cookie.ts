/** Mã giỏ backend sinh: 32 byte dạng base64url. */
const CART_TOKEN = /^[\w-]{43}$/

/** Giá trị cookie hoặc header → mã giỏ, hoặc `null` (coi như chưa có giỏ). */
export function parseCartToken(raw: string | null | undefined): string | null {
  return raw && CART_TOKEN.test(raw) ? raw : null
}

/**
 * Tiền tố `__Host-` buộc trình duyệt chỉ nhận cookie Secure, Path=/, không Domain. `secure` tắt khi chạy dev: Safari
 * không lưu cookie Secure trên http://localhost.
 */
export function cartCookieName(secure: boolean): string {
  return secure ? "__Host-cart" : "cart-dev"
}

/** Thuộc tính cookie theo cart.md. `expiresAt` thiếu hoặc sai → `null`: không đặt cookie. */
export function cartCookieOptions(expiresAt: string | null, secure: boolean) {
  const expires = new Date(expiresAt ?? NaN)
  if (Number.isNaN(expires.getTime())) return null
  return {
    httpOnly: true,
    secure,
    sameSite: "lax",
    path: "/",
    expires,
  } as const
}
