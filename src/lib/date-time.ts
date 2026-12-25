const FORMAT = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Ho_Chi_Minh",
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
})

/** Thời điểm ISO-8601 → "15:00 25/12/2026" giờ Việt Nam. Sai dạng → chuỗi rỗng. */
export function formatDateTime(iso: string): string {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return ""
  const part = Object.fromEntries(
    FORMAT.formatToParts(date).map(({ type, value }) => [type, value])
  )
  return `${part.hour}:${part.minute} ${part.day}/${part.month}/${part.year}`
}
