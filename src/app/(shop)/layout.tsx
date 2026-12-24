import { PageShell } from "@/components/layout/page-shell"
import { CategoryFooter } from "@/features/categories/components/category-footer"

/** Trang danh mục, sản phẩm: `ensureStatic` nên không được dùng `connection()` ở đây (CLAUDE.md). */
export default function ShopLayout({ children }: LayoutProps<"/">) {
  return <PageShell footer={<CategoryFooter />}>{children}</PageShell>
}
