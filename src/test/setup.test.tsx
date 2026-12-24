import { render, screen } from "@testing-library/react"
import { http, HttpResponse } from "msw"
import { describe, expect, it, vi } from "vitest"

import { API, server } from "@/test/msw-server"

describe("bộ test", () => {
  it("dựng được component và có matcher DOM", () => {
    render(<h1>Danh mục</h1>)
    expect(screen.getByRole("heading", { name: "Danh mục" })).toBeVisible()
  })

  it("trả dữ liệu từ handler đã khai báo", async () => {
    server.use(http.get(`${API}/api/categories`, () => HttpResponse.json([])))
    const response = await fetch(`${API}/api/categories`)
    expect(await response.json()).toEqual([])
  })

  it("chặn request không có handler, kể cả handler của test trước", async () => {
    const consoleError = vi.spyOn(console, "error").mockReturnValue()
    await expect(fetch(`${API}/api/categories`)).rejects.toThrow()
    consoleError.mockRestore()
  })
})
