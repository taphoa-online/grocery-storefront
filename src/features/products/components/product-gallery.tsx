"use client"

import { useState } from "react"

import { ProductImage } from "@/components/patterns/product-image"
import type { GalleryImage } from "@/features/products/lib/gallery"
import { t } from "@/locales"

/** DESIGN.md 2.6 */
const MAIN_SIZES = "(min-width: 1280px) 640px, (min-width: 1024px) 55vw, 100vw"

/** Ảnh lớn và dải ảnh nhỏ (DESIGN.md 2.5). Một ảnh thì không hiện dải ảnh nhỏ. */
export function ProductGallery({
  images,
  name,
}: {
  images: readonly [GalleryImage, ...GalleryImage[]]
  name: string
}) {
  const [index, setIndex] = useState(0)
  const current = images[index] ?? images[0]
  return (
    <div className="flex flex-col gap-4">
      <ProductImage
        url={current.url}
        alt={t.product.imageAlt(name, current.position)}
        sizes={MAIN_SIZES}
        eager
      />
      {images.length > 1 && (
        <ul aria-label={t.product.images} className="flex flex-wrap gap-2">
          {images.map(({ url, position }, i) => (
            <li key={position}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={t.product.showImage(position)}
                aria-current={i === index ? "true" : undefined}
                className="group block size-16 cursor-pointer rounded-lg aria-[current=true]:ring-2 aria-[current=true]:ring-brand-600"
              >
                <ProductImage url={url} alt="" sizes="64px" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
