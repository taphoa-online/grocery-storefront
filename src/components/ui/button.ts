const BASE =
  "inline-flex h-11 items-center justify-center rounded-pill px-5 text-button whitespace-nowrap transition-colors motion-reduce:transition-none disabled:cursor-not-allowed disabled:opacity-50"

const VARIANTS = {
  primary: "bg-brand-600 text-canvas hover:bg-brand-700 active:bg-brand-800",
  secondary: "border border-border-input bg-canvas text-ink hover:bg-surface-2",
  danger: "bg-danger-strong text-canvas hover:bg-danger-fg",
} as const

/** Class của nút (DESIGN.md 2.5), dùng chung cho `<button>` và `<Link>` trông như nút. */
export function buttonClass(variant: keyof typeof VARIANTS): string {
  return `${BASE} ${VARIANTS[variant]}`
}
