import type { ProductDetail } from "@/features/products/types"
import type { Api } from "@/lib/api/create-api"
import { toFound, type Found } from "@/lib/api/found"

export function fetchProduct(
  api: Api,
  slug: string
): Promise<Found<ProductDetail>> {
  return toFound(api.get<ProductDetail>(["api", "products", slug]))
}
