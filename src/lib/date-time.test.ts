import { expect, it } from "vitest"

import { formatDateTime } from "@/lib/date-time"

it.each([
  ["2026-12-25T08:00:00Z", "15:00 25/12/2026"],
  ["2026-12-31T17:00:00Z", "00:00 01/01/2027"],
  ["2026-01-02T03:04:59.999Z", "10:04 02/01/2026"],
  ["", ""],
  ["x", ""],
])("%j → %j", (iso, text) => {
  expect(formatDateTime(iso)).toBe(text)
})
