const SEPARATORS = /[\s\p{Z}.()-]+/gu
const WITH_COUNTRY_CODE = /^\+?84(?:0)?(\d{9})$/
const MOBILE = /^0[35789]\d{8}$/

/** Số di động Việt Nam khách gõ → dạng `0xxxxxxxxx`, hoặc `null`. Cùng quy tắc với backend (Phones.java). */
export function normalizePhone(raw: unknown): string | null {
  if (typeof raw !== "string") return null
  const phone = raw.replace(SEPARATORS, "").replace(WITH_COUNTRY_CODE, "0$1")
  return MOBILE.test(phone) ? phone : null
}
