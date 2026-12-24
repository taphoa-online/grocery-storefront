import { expect, it } from "vitest"

import { gridItemClass } from "@/features/products/lib/grid-class"

it.each([
  [0, true, ""],
  [2, true, ""],
  [3, true, "sm:hidden lg:block"],
  [4, true, "hidden xl:block"],
  [3, false, ""],
  [19, false, ""],
])("vị trí %i, một hàng %j → %j", (index, oneRow, className) => {
  expect(gridItemClass(index, oneRow)).toBe(className)
})
