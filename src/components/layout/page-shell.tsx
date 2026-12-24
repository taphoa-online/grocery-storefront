import type { ReactNode } from "react"

/** Phần thân trang dưới đầu trang: nội dung chính và chân trang. */
export function PageShell({
  children,
  footer,
}: {
  children: ReactNode
  footer: ReactNode
}) {
  return (
    <>
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>
      {footer}
    </>
  )
}
