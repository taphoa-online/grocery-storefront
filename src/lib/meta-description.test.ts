import { describe, expect, it } from "vitest"

import { buildMetaDescription } from "@/lib/meta-description"

describe("buildMetaDescription", () => {
  it.each([[null], [undefined], [""], [" \n "]])("%j → không có", (raw) => {
    expect(buildMetaDescription(raw)).toBeUndefined()
  })

  it("gộp khoảng trắng và xuống dòng", () => {
    expect(buildMetaDescription(" Nước ngọt,\n\n bia ")).toBe("Nước ngọt, bia")
  })

  it("đúng 160 ký tự → giữ nguyên", () => {
    expect(buildMetaDescription("a".repeat(160))).toBe("a".repeat(160))
  })

  it("dài quá → cắt ở ranh giới từ, không quá 160", () => {
    const result = buildMetaDescription("mười ".repeat(50))!
    expect(result.length).toBeLessThanOrEqual(160)
    expect(result.endsWith("mười…")).toBe(true)
  })

  it("một từ rất dài, emoji → không cắt đôi ký tự", () => {
    expect(buildMetaDescription("😀".repeat(161))).toBe(`${"😀".repeat(159)}…`)
  })
})
