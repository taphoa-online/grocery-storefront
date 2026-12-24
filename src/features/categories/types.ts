/** Hợp đồng: grocery-backend/docs/api/categories.md, phần "API công khai danh mục". */
export type CategoryRef = { name: string; slug: string }

export type CategoryNode = CategoryRef & {
  description: string | null
  children: CategoryNode[]
}

export type CategoryDetail = CategoryNode & {
  /** `null` với danh mục gốc. */
  parent: CategoryRef | null
}
