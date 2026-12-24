import type { Metadata } from "next"

import { inter } from "@/app/fonts"
import { SiteHeader } from "@/components/layout/site-header"
import { t } from "@/locales"
import "./globals.css"

export const metadata: Metadata = {
  title: { default: t.app.name, template: `%s | ${t.app.name}` },
  description: t.app.description,
}

/** `main` và chân trang nằm ở PageShell, vì trang chủ và trang hàng đọc dữ liệu chân trang theo cách khác nhau. */
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="vi" className={inter.variable}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only z-20 rounded-sm bg-canvas text-brand-600 focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:px-4 focus:py-3"
        >
          {t.common.skipToContent}
        </a>
        <SiteHeader />
        {children}
      </body>
    </html>
  )
}
