import "server-only"

import { createApi } from "@/lib/api/create-api"
import { readEnv } from "@/lib/env/read-env"
import { t } from "@/locales"

/** Cổng gọi grocery-backend, chỉ dùng ở server. */
export const api = createApi({
  baseUrl: readEnv(process.env, t.env).apiBaseUrl,
})
