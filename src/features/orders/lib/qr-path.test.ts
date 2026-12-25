import { encode } from "uqr"
import { expect, it } from "vitest"

import { qrPath } from "@/features/orders/lib/qr-path"

const X = true
const o = false

it.each([
  ["rỗng", [], ""],
  ["toàn trắng", [[o, o]], ""],
  ["một ô", [[X]], "M0 0h1v1h-1z"],
  ["gộp ô liền nhau", [[X, X, o, X]], "M0 0h2v1h-2zM3 0h1v1h-1z"],
  ["chạm mép phải", [[o], [o, X, X]], "M1 1h2v1h-2z"],
])("%s", (_, rows, path) => {
  expect(qrPath(rows)).toBe(path)
})

it("vẽ lại đúng từng ô của mã thật", () => {
  const { size, data } = encode("000201010212DH7K2M9QXW", {
    ecc: "M",
    border: 4,
  })
  const drawn = data.map((row) => row.map(() => false))
  for (const [, x, y, width] of qrPath(data).matchAll(/M(\d+) (\d+)h(\d+)/g))
    for (let i = 0; i < +width; i++) drawn[+y][+x + i] = true
  expect(drawn).toEqual(data)
  expect(data).toHaveLength(size)
})
