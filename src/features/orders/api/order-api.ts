import type { Order } from "@/features/orders/types"
import type { Api } from "@/lib/api/create-api"
import { toFound, type Found } from "@/lib/api/found"

async function send(
  api: Api,
  code: string,
  action: "lookup" | "cancel",
  phone: string
): Promise<Order> {
  const { data } = await api.request<Order>({
    method: "POST",
    segments: ["api", "orders", code, action],
    body: { phone },
  })
  return data
}

/** Sai mã hoặc sai số điện thoại → `{ ok: false }`, backend không cho biết sai cái nào. */
export function lookupOrder(
  api: Api,
  code: string,
  phone: string
): Promise<Found<Order>> {
  return toFound(send(api, code, "lookup", phone))
}

/** Huỷ lại đơn đã huỷ vẫn thành công, nên gửi lại an toàn. */
export function cancelOrder(
  api: Api,
  code: string,
  phone: string
): Promise<Order> {
  return send(api, code, "cancel", phone)
}
