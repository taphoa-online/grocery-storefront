import "server-only"

import { cacheLife } from "next/cache"

import { fetchProduct } from "@/features/products/api/fetch-product"
import { api } from "@/lib/api"
import { SHOP_CACHE } from "@/lib/shop-cache"

export async function getProduct(slug: string) {
  "use cache"
  cacheLife(SHOP_CACHE)
  return fetchProduct(api, slug)
}
