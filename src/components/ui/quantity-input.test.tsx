import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { useState } from "react"
import { describe, expect, it, vi } from "vitest"

import { QuantityInput } from "@/components/ui/quantity-input"
import { t } from "@/locales"

function setup(initial: number, disabled = false) {
  const onChange = vi.fn()
  function Host() {
    const [value, setValue] = useState(initial)
    return (
      <QuantityInput
        name="Bia"
        value={value}
        disabled={disabled}
        onChange={(next) => {
          onChange(next)
          setValue(next)
        }}
      />
    )
  }
  render(<Host />)
  return {
    onChange,
    input: screen.getByRole("textbox", { name: t.quantity.input }),
    minus: screen.getByRole("button", { name: t.quantity.decrease }),
    plus: screen.getByRole("button", { name: t.quantity.increase }),
  }
}

describe("QuantityInput", () => {
  it("nút + và −", async () => {
    const { input, minus, plus } = setup(1)
    expect(minus).toBeDisabled()
    await userEvent.click(plus)
    expect(input).toHaveValue("2")
    await userEvent.click(minus)
    expect(input).toHaveValue("1")
  })

  it("khoá + ở 99", () => {
    expect(setup(99).plus).toBeDisabled()
  })

  it("gõ số hợp lệ → báo ra ngoài", async () => {
    const { input, onChange } = setup(1)
    await userEvent.clear(input)
    await userEvent.type(input, "12")
    expect(onChange).toHaveBeenLastCalledWith(12)
  })

  it.each(["0", "a"])("gõ %j → không báo, rời ô thì về số cũ", async (text) => {
    const { input, onChange } = setup(5)
    await userEvent.clear(input)
    await userEvent.type(input, text)
    await userEvent.tab()
    expect(onChange).not.toHaveBeenCalled()
    expect(input).toHaveValue("5")
  })

  it("bên ngoài đổi số khi đang gõ → hiện số bên ngoài", async () => {
    const field = (value: number) => (
      <QuantityInput name="Bia" value={value} onChange={() => {}} />
    )
    const { rerender } = render(field(9))
    const input = screen.getByRole("textbox")
    await userEvent.clear(input)
    await userEvent.type(input, "9")
    rerender(field(2))
    expect(input).toHaveValue("2")
  })

  it("disabled → khoá cả ba", () => {
    const { input, minus, plus } = setup(5, true)
    for (const element of [input, minus, plus]) expect(element).toBeDisabled()
  })
})
