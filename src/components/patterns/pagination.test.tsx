import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { Pagination } from "@/components/patterns/pagination"
import { t } from "@/locales"

const text = t.common.pagination
const show = (page: number, totalPages: number) =>
  render(
    <Pagination page={page} totalPages={totalPages} hrefOf={(p) => `/p/${p}`} />
  )

describe("Pagination", () => {
  it.each([0, 1])("%i trang → không hiện", (total) => {
    show(1, total)
    expect(screen.queryByRole("navigation")).not.toBeInTheDocument()
  })

  it("trang giữa: đánh dấu trang hiện tại, có trước và sau", () => {
    show(2, 3)
    expect(screen.getByRole("link", { current: "page" })).toHaveAccessibleName(
      text.page(2)
    )
    const link = (name: string) => screen.getByRole("link", { name })
    expect(link(text.previous)).toHaveAttribute("href", "/p/1")
    expect(link(text.next)).toHaveAttribute("href", "/p/3")
  })

  it("trang đầu không có liên kết trước, trang cuối không có liên kết sau", () => {
    const { unmount } = show(1, 2)
    expect(screen.queryByRole("link", { name: text.previous })).toBeNull()
    unmount()
    show(2, 2)
    expect(screen.queryByRole("link", { name: text.next })).toBeNull()
  })
})
