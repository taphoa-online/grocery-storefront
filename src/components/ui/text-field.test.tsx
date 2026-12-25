import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { TextField } from "@/components/ui/text-field"

describe("TextField", () => {
  it("nối nhãn; không lỗi thì không đánh dấu sai", () => {
    render(<TextField label="Họ tên" name="recipientName" maxLength={100} />)
    const input = screen.getByRole("textbox", { name: "Họ tên" })
    expect(input).toBeRequired()
    expect(input).toHaveAttribute("maxlength", "100")
    expect(input).not.toHaveAttribute("aria-invalid")
  })

  it("có lỗi → đọc được cùng ô", () => {
    render(<TextField label="Họ tên" error="Nhập họ tên." />)
    const input = screen.getByRole("textbox")
    expect(input).toBeInvalid()
    expect(input).toHaveAccessibleDescription("Nhập họ tên.")
  })

  it("nhiều dòng, không bắt buộc", () => {
    render(<TextField label="Ghi chú" multiline optional />)
    const input = screen.getByRole("textbox", { name: /Ghi chú/ })
    expect(input.tagName).toBe("TEXTAREA")
    expect(input).not.toBeRequired()
  })
})
