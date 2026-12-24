import { expect, it } from "vitest"

import { resolveListState } from "@/features/categories/lib/list-state"

it.each([
  [1, 20, "list"],
  [3, 1, "list"],
  [1, 0, "empty"],
  [2, 0, "not-found"],
  [100_000, 0, "not-found"],
])("trang %i có %i sản phẩm → %s", (page, count, state) => {
  expect(resolveListState(page, count)).toBe(state)
})
