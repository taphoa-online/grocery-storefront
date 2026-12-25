import type { Metadata } from "next"

/** Giỏ, đơn hàng là của riêng từng khách: không cho công cụ tìm kiếm lưu. */
export const metadata: Metadata = { robots: { index: false } }

export { RequestTimeShell as default } from "@/features/categories/components/request-time-shell"
