"use client"

import Image from "next/image"
import { useState } from "react"

import { resolveImageSrc } from "@/lib/image-src"

function Fallback({ alt }: { alt: string }) {
  return (
    <span
      role={alt ? "img" : undefined}
      aria-label={alt || undefined}
      aria-hidden={alt ? undefined : true}
      className="flex size-full items-center justify-center bg-surface-2 text-ink-3"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-1/4 max-w-12"
        aria-hidden
      >
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <circle cx="9" cy="9" r="2" />
        <path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21" />
      </svg>
    </span>
  )
}

function Photo({
  src,
  alt,
  sizes,
  eager,
}: {
  src: string
  alt: string
  sizes: string
  eager: boolean
}) {
  const [failed, setFailed] = useState(false)
  if (failed) return <Fallback alt={alt} />
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      onError={() => setFailed(true)}
      className="object-contain p-2"
    />
  )
}

/**
 * Ảnh sản phẩm trong khung vuông giữ sẵn chỗ (DESIGN.md 2.6). Chưa có ảnh, địa chỉ lạ hoặc ảnh lỗi → ảnh thay thế,
 * bố cục không đổi.
 */
export function ProductImage({
  url,
  alt,
  sizes,
  eager = false,
}: {
  /** `imageUrl` / phần tử của `images[]` trong API sản phẩm. */
  url: string | null | undefined
  /** Để `""` khi tên sản phẩm nằm ngay bên cạnh. */
  alt: string
  /** Bề rộng ảnh hiển thị theo màn hình; thiếu thì trình duyệt tải ảnh rộng bằng cả màn hình. */
  sizes: string
  /** Chỉ bật cho ảnh lớn đầu tiên của trang. */
  eager?: boolean
}) {
  const src = resolveImageSrc(url)
  return (
    <span className="relative block aspect-square w-full overflow-hidden rounded-lg border border-hairline bg-canvas group-hover:border-border-input">
      {src ? (
        <Photo key={src} src={src} alt={alt} sizes={sizes} eager={eager} />
      ) : (
        <Fallback alt={alt} />
      )}
    </span>
  )
}
