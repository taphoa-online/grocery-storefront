import { t } from "@/locales"

/** Số nguyên → "1.000.000" (dấu chấm phân cách hàng nghìn, giống CMS). */
export function formatNumber(value: number): string {
  return String(value).replace(/\B(?=(\d{3})+(?!\d))/g, ".")
}

/** Tiền VND → "10.000đ". */
export function formatVnd(value: number): string {
  return t.common.vnd(formatNumber(value))
}
