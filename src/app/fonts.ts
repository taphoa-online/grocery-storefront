import { Inter } from "next/font/google"

/** Tải lúc build, phục vụ từ máy chủ của mình. Dùng qua class `font-sans` (globals.css). */
export const inter = Inter({
  subsets: ["latin", "vietnamese"],
  variable: "--font-inter",
})
