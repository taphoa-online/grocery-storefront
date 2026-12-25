import { fetchCart } from "@/features/cart/api/cart-api"
import { readCartToken } from "@/features/cart/api/cart-session"
import { api } from "@/lib/api"
import { getErrorDigest } from "@/lib/error-digest"

const NO_STORE = { headers: { "Cache-Control": "no-store" } }

/** Số món cho đầu trang. Chỉ đọc: sửa giỏ phải là Server Action, nơi Next chống CSRF (cart.md). */
export async function GET() {
  const token = await readCartToken()
  if (!token) return Response.json({ itemCount: 0 }, NO_STORE)
  try {
    const { itemCount } = await fetchCart(api, token)
    return Response.json({ itemCount }, NO_STORE)
  } catch (error) {
    console.error("Cart item count unavailable:", getErrorDigest(error))
    return new Response(null, { status: 503, ...NO_STORE })
  }
}
