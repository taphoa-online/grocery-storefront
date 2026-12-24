// @vitest-environment node
import { ESLint } from "eslint"
import { describe, expect, it } from "vitest"

const eslint = new ESLint()

/** Số lỗi "chữ viết thẳng" khi đặt `code` ở `filePath` (file không cần tồn tại). */
async function countViolations(code: string, filePath: string) {
  const [result] = await eslint.lintText(code, { filePath })
  return result.messages.filter((m) => m.ruleId === "no-restricted-syntax")
    .length
}

const PAGE = "src/app/x.tsx"

describe("ESLint chặn chữ tiếng Việt viết thẳng", () => {
  it.each([
    ["chữ trong JSX", "export const X = () => <p>Giỏ hàng</p>"],
    ["thuộc tính", 'export const X = () => <a aria-label="Đóng" href="#x" />'],
    ["chuỗi", 'export const x = "Hết hàng"'],
    ["template", "export const x = (n: number) => `Còn ${n} món ở kệ`"],
    ["chữ hoa có dấu", 'export const x = "ĐỒ UỐNG"'],
    ["dấu tách rời (NFD)", `export const x = "${"Giá".normalize("NFD")}"`],
  ])("báo lỗi: %s", async (_, code) => {
    expect(await countViolations(code, PAGE)).toBeGreaterThan(0)
  })

  it.each([
    ["comment", "// Giỏ hàng\nexport const x = 1", PAGE],
    ["chữ không dấu", 'export const x = "/danh-muc"', PAGE],
    ["file chữ", 'export const x = "Giỏ hàng"', "src/locales/vi.ts"],
    ["file test", 'export const x = "Giỏ hàng"', "src/app/x.test.tsx"],
  ])("cho qua: %s", async (_, code, filePath) => {
    expect(await countViolations(code, filePath)).toBe(0)
  })
})
