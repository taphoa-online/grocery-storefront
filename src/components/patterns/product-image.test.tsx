import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ProductImage } from "@/components/patterns/product-image"

const URL_A = "/api/images/a.jpg"
const URL_B = "/api/images/b.jpg"
const image = (url: string | null, alt = "Bia") => (
  <ProductImage url={url} alt={alt} sizes="50vw" />
)

describe("ProductImage", () => {
  it("tải bản thu nhỏ qua next/image, không tải ảnh gốc", () => {
    render(image(URL_A))
    const img = screen.getByRole("img", { name: "Bia" })
    expect(img).toHaveAttribute("sizes", "50vw")
    expect(img).toHaveAttribute("loading", "lazy")
    expect(img.getAttribute("src")).toContain("/_next/image?url=")
  })

  it("ảnh đầu trang tải ngay", () => {
    render(<ProductImage url={URL_A} alt="Bia" sizes="50vw" eager />)
    expect(screen.getByRole("img")).toHaveAttribute("loading", "eager")
  })

  it.each([[null], ["https://evil.example/a.jpg"]])(
    "địa chỉ %j → ảnh thay thế, vẫn đọc được tên",
    (url) => {
      render(image(url))
      expect(screen.getByRole("img", { name: "Bia" }).tagName).toBe("SPAN")
    }
  )

  it("ảnh lỗi → ảnh thay thế; đổi sang ảnh khác thì tải lại", () => {
    const { rerender } = render(image(URL_A))
    fireEvent.error(screen.getByRole("img"))
    expect(screen.getByRole("img").tagName).toBe("SPAN")
    rerender(image(URL_B))
    expect(screen.getByRole("img").tagName).toBe("IMG")
  })

  it("alt rỗng → trình đọc màn hình bỏ qua ảnh thay thế", () => {
    render(image(null, ""))
    expect(screen.queryByRole("img")).not.toBeInTheDocument()
  })
})
