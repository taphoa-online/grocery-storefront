import type { Metadata } from "next"

import { t } from "@/locales"

export const metadata: Metadata = { title: t.notFound.title }

/** Danh mục, sản phẩm không tồn tại: nằm trong layout trang hàng nên vẫn có chân trang đầy đủ. */
export { NotFoundMessage as default } from "@/components/patterns/not-found-message"
