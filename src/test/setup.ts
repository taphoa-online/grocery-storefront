// Chạy trước mỗi file test: thêm matcher DOM (toBeInTheDocument…), bật API giả (MSW) và dọn sau mỗi test.
import "@testing-library/jest-dom/vitest"
import { cleanup, configure } from "@testing-library/react"
import { afterAll, afterEach, beforeAll } from "vitest"

import { server } from "@/test/msw-server"

// Mặc định chỉ chờ 1 giây: hết giờ oan khi máy hoặc CI đang tải nặng.
configure({ asyncUtilTimeout: 4000 })

// Request không có handler → lỗi ngay, để test không vô tình gọi mạng thật.
beforeAll(() => server.listen({ onUnhandledFrame: "error" }))

afterEach(() => {
  cleanup()
  server.resetHandlers()
})

afterAll(() => server.close())
