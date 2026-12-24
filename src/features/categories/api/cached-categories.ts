import "server-only"

import { cacheLife } from "next/cache"

import {
  fetchCategory,
  fetchCategoryProducts,
  fetchCategoryTree,
} from "@/features/categories/api/fetch-categories"
import { api } from "@/lib/api"
import { SHOP_CACHE } from "@/lib/shop-cache"

export async function getCategoryTree() {
  "use cache"
  cacheLife(SHOP_CACHE)
  return fetchCategoryTree(api)
}

export async function getCategory(slug: string) {
  "use cache"
  cacheLife(SHOP_CACHE)
  return fetchCategory(api, slug)
}

export async function getCategoryProducts(
  slug: string,
  page: number,
  size: number
) {
  "use cache"
  cacheLife(SHOP_CACHE)
  return fetchCategoryProducts(api, slug, page, size)
}
