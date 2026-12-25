import type { NextConfig } from "next"

import { readEnv } from "./src/lib/env/read-env"
import { t } from "./src/locales"

// Thiếu hoặc sai biến môi trường thì dừng ngay, thay vì ra bản build hỏng ảnh.
const { apiBaseUrl } = readEnv(process.env, t.env)

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Khi chạy dev, Next in cả tham số của Server Action ra terminal: có số điện thoại, địa chỉ của khách.
  logging: { serverFunctions: false },
  images: {
    // Chỉ thu nhỏ ảnh sản phẩm; `search: ""` chặn thêm query để tạo vô số bản ảnh.
    localPatterns: [{ pathname: "/api/images/**", search: "" }],
    // Ảnh lớn nhất hiển thị khoảng 640px, gấp đôi cho màn hình nét là đủ.
    deviceSizes: [640, 750, 828, 1080, 1200],
    // Backend nhận ảnh tới 5MB = 5.242.880 byte; thấp hơn số đó thì ảnh sát 5MB lỗi 413.
    maximumResponseBody: 6_000_000,
    maximumDiskCacheSize: 1_000_000_000,
  },
  // Chỉ mở đường ảnh, không mở cả /api. Giá trị apiBaseUrl chốt lúc build.
  rewrites: async () => [
    {
      source: "/api/images/:file",
      destination: `${apiBaseUrl}/api/images/:file`,
    },
  ],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
}

export default nextConfig
