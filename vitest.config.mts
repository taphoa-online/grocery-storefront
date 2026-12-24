import { resolve } from "node:path"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vitest/config"

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { "@": resolve(import.meta.dirname, "./src") },
  },
  test: {
    environment: "jsdom",
    include: ["src/**/*.test.{ts,tsx}"],
    setupFiles: "./src/test/setup.ts",
    // Dài hơn vài lần `asyncUtilTimeout` (setup.ts) để lỗi báo đúng phần tử không tìm thấy, không báo hết giờ.
    testTimeout: 15_000,
  },
})
