import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { describe, expect, it, vi } from "vitest"

import { LoadError } from "@/components/patterns/load-error"
import { t } from "@/locales"

describe("LoadError", () => {
  it("hiện mã tra cứu và gọi lại khi bấm Thử lại", async () => {
    const retry = vi.fn()
    const error = Object.assign(new Error("x"), { digest: "4f1c" })
    render(<LoadError error={error} retry={retry} />)
    expect(screen.getByText(t.common.traceId("4f1c"))).toBeVisible()
    await userEvent.click(screen.getByRole("button", { name: t.common.retry }))
    expect(retry).toHaveBeenCalledOnce()
  })

  it("không có mã → không hiện dòng mã; không lộ nội dung lỗi", () => {
    render(<LoadError error={new Error("bí mật")} retry={vi.fn()} />)
    expect(screen.queryByText(/Mã tra cứu/)).not.toBeInTheDocument()
    expect(screen.queryByText(/bí mật/)).not.toBeInTheDocument()
  })
})
