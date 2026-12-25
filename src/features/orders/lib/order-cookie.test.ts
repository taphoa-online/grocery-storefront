import { expect, it } from "vitest"

import { orderCookie } from "@/features/orders/lib/order-cookie"

it("chỉ gửi tới trang đơn, 24 giờ, script không đọc được", () => {
  expect(orderCookie("DH7K2M9QXW", true)).toEqual({
    name: "__Secure-don_DH7K2M9QXW",
    options: {
      httpOnly: true,
      secure: true,
      sameSite: "lax",
      path: "/don-hang",
      maxAge: 86_400,
    },
  })
})

it("dev: không Secure thì không có tiền tố `__`", () => {
  const { name, options } = orderCookie("DH7K2M9QXW", false)
  expect(name).not.toMatch(/^__/)
  expect(options.secure).toBe(false)
})

it("mỗi đơn một cookie", () => {
  expect(orderCookie("A", true).name).not.toBe(orderCookie("B", true).name)
})
