import type { CategoryRef } from "@/features/categories/types"

/** Hợp đồng: grocery-backend/docs/api/products.md, phần "API công khai". */
export type ProductListItem = {
  name: string
  slug: string
  unit: string
  brand: string | null
  price: number
  inStock: boolean
  imageUrl: string | null
}

export type ProductPage = {
  items: ProductListItem[]
  page: number
  size: number
  totalItems: number
  totalPages: number
}

export type ProductDetail = {
  name: string
  slug: string
  description: string | null
  unit: string
  brand: string | null
  price: number
  inStock: boolean
  /** Đúng thứ tự hiển thị, `[]` khi chưa có ảnh. */
  images: string[]
  category: CategoryRef & { parent: CategoryRef | null }
}
