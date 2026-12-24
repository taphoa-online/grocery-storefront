import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it } from "vitest"

import { ProductGallery } from "@/features/products/components/product-gallery"
import { buildGallery } from "@/features/products/lib/gallery"
import { t } from "@/locales"

const show = (...urls: string[]) =>
  render(<ProductGallery images={buildGallery(urls)} name="Bia" />)
const thumb = (position: number) =>
  screen.getByRole("button", { name: t.product.showImage(position) })

describe("ProductGallery", () => {
  it("bấm ảnh nhỏ → đổi ảnh lớn và đánh dấu ảnh đang xem", async () => {
    show("/api/images/a.jpg", "/api/images/b.jpg")
    expect(thumb(1)).toHaveAttribute("aria-current", "true")
    await userEvent.click(thumb(2))
    const main = screen.getByRole("img", { name: t.product.imageAlt("Bia", 2) })
    expect(main.getAttribute("src")).toContain("b.jpg")
    expect(thumb(1)).not.toHaveAttribute("aria-current")
    expect(thumb(2)).toHaveAttribute("aria-current", "true")
  })

  it.each([[["/api/images/a.jpg"]], [[]]])(
    "%j → không có dải ảnh nhỏ",
    (urls) => {
      show(...urls)
      expect(screen.queryByRole("button")).not.toBeInTheDocument()
      expect(
        screen.getByRole("img", { name: t.product.imageAlt("Bia", 1) })
      ).toBeVisible()
    }
  )
})
