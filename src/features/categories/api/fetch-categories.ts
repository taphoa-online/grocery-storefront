import type { CategoryDetail, CategoryNode } from "@/features/categories/types"
import type { ProductPage } from "@/features/products/types"
import type { Api } from "@/lib/api/create-api"
import { toFound, type Found } from "@/lib/api/found"

export const PRODUCTS_PER_PAGE = 20

export function fetchCategoryTree(api: Api): Promise<CategoryNode[]> {
  return api.get(["api", "categories"])
}

export function fetchCategory(
  api: Api,
  slug: string
): Promise<Found<CategoryDetail>> {
  return toFound(api.get<CategoryDetail>(["api", "categories", slug]))
}

export function fetchCategoryProducts(
  api: Api,
  slug: string,
  page: number,
  size: number
): Promise<Found<ProductPage>> {
  return toFound(
    api.get<ProductPage>(["api", "categories", slug, "products"], {
      page,
      size,
    })
  )
}
