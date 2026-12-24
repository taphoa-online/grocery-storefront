@AGENTS.md

# CLAUDE.md — grocery-storefront

Trang bán hàng (Next.js 16 App Router, React 19, TypeScript, Tailwind 4) cho website tạp hoá. Gọi API của
`grocery-backend` (repo cạnh bên: `../grocery-backend`). Repo **public**.

> **Đang dựng nền.** Các mục đánh dấu ⏳ là quy ước đã duyệt nhưng **chưa có trong code**: công cụ (Prettier, Vitest,
> CI) ở PR 2; `src/lib`, `src/locales`, token, component ở PR 3. PR nào làm xong thì bỏ dấu ⏳ tương ứng.

## Lệnh

| Việc | Lệnh |
|---|---|
| Đúng phiên bản Node | `nvm use` (Node theo `.nvmrc`) |
| Cài thư viện | `npm install` (chỉ npm, commit `package-lock.json`) |
| Chạy dev | `npm run dev` → http://localhost:3000 |
| Lint / build | `npm run lint` · `npm run build` (build kiểm cả kiểu) |
| ⏳ Biến môi trường | `cp .env.example .env` |
| ⏳ Định dạng / kiểu / test | `npm run format:check` · `npm run typecheck` · `npm test` |

Backend cho dev chạy ở cửa sổ `grocery-backend`: `docker compose up -d` rồi
`mise exec -- ./mvnw spring-boot:run` (http://localhost:8080).

## Tài liệu phải đọc trước khi làm

- `DESIGN.md` — hệ thiết kế. Phần 1 dùng chung với `grocery-cms`.
- `../grocery-backend/docs/api/<tính-năng>.md` — hợp đồng API; `../grocery-backend/docs/erd.md` — dữ liệu;
  `../grocery-backend/docs/roadmap.md` — thứ tự tính năng.
- `node_modules/next/dist/docs/` — tài liệu đúng bản Next đang cài (xem `AGENTS.md`).
- `docs/design-ref/` — tham khảo bên ngoài, **không** phải thiết kế của dự án.

## Cấu trúc ⏳

```
src/
  app/          route, layout, error, global-error, not-found
  components/   ui/ (Button…), layout/ (Header, Footer), patterns/ (ProductImage, ErrorState…)
  features/<f>/ mỗi tính năng: api/ (đọc dữ liệu), components/, lib/ (hàm pure)
  lib/          api/ (fetch, ApiError), env/, money.ts, image-src.ts, error-message.ts
  locales/      vi.ts — toàn bộ chữ hiển thị
  styles/       tokens.css — token thiết kế
  test/         setup.ts, msw-server.ts
```

- Test đặt cạnh file, đuôi `.test.ts(x)`. Alias `@/` → `src/`. Chỉ tạo thư mục khi có file thật.

## Quy ước bắt buộc

- **Hàm pure**: logic quyết định tách thành hàm pure, không import React hay Next, không gọi API, không tự đọc thời
  gian hay biến môi trường. Page, component, hàm `use cache` chỉ nối dây. Mỗi hàm pure mới/sửa có unit test
  đúng/sai/biên.
- **Gọi API**: chỉ từ server, qua `src/lib/api` (có `import "server-only"`), không gọi `fetch` thẳng trong page.
  Mỗi request có thời gian chờ và `X-Request-Id`. Mọi lỗi là `ApiError` (`status`, `code`, `traceId`): mất mạng =
  `NETWORK_ERROR`, quá giờ = `TIMEOUT`, body không phải problem+json = `UNEXPECTED_RESPONSE` (cùng tên với CMS).
- **Lỗi**: rẽ nhánh theo `code`, không theo `detail`. `PRODUCT_NOT_FOUND` / `CATEGORY_NOT_FOUND` → hàm cache **trả
  về** `{ ok: false }`, trang gọi `notFound()`. Mọi lỗi khác → **ném**, để không bị lưu vào cache; `error.tsx` hiện
  "Thử lại" và mã tra cứu.
- **Cache**: mỗi hàm `use cache` khai `cacheLife` ngay trong hàm. Tách hàm gọi API thường (test được) khỏi hàm bọc
  `use cache` (mỏng, không test). Không đưa dữ liệu riêng của một khách vào `use cache`.
- **Ảnh**: `ProductImage`, không dùng thẳng `<img>` hay `next/image` cho ảnh sản phẩm; luôn có `sizes` (DESIGN.md 2.6).
- **Thiết kế**: chỉ dùng token trong `DESIGN.md`, không dùng màu mặc định của Tailwind (`zinc-*`…) hay mã màu trong
  component. Đổi thiết kế → sửa `DESIGN.md` trước. Không có giao diện tối.
- **Chữ giao diện**: mọi chữ hiển thị (kể cả `aria-label`, tiêu đề trang) nằm ở `src/locales/vi.ts`, dùng qua
  `import { t } from "@/locales"`; câu có biến viết dạng hàm. Test lấy chữ từ `t`.
- **Bảo mật**: `API_BASE_URL` không có tiền tố `NEXT_PUBLIC_`. Không secret trong code; không `dangerouslySetInnerHTML`
  với dữ liệu API; không log header/body.
- **Thư viện**: chưa dùng shadcn/ui, TanStack Query, axios. Muốn thêm gói thì nêu trong plan và hỏi trước.
- **Git**: mọi thay đổi vào `main` qua PR, chỉ Rebase and merge → mỗi commit phải xanh. Commit theo Conventional
  Commits, mô tả tiếng Việt có dấu.

## Checklist riêng của dự án

Phần 3 của `~/.claude/feature-checklist.md`. Mỗi khi review ra lỗi hoặc có sự cố, thêm một dòng.

- Spec Kit (`.specify/`, `.claude/`, `specs/`) để cục bộ, đã `.gitignore` — giống hai repo kia.
- Lỗi ném qua `use cache` mất `code`, `status`, `message` ở production. Gán `traceId` vào `error.digest` thì mã vẫn tới
  `error.tsx` (đã thử trên 16.5.3).
- Đọc dữ liệu theo slug trong `<Suspense>` → slug không tồn tại trả HTTP **200**. Muốn trả 404: trang đặt
  `ensureStatic = "navigation"` và `generateStaticParams` trả một slug giữ chỗ, gặp slug đó thì gọi `notFound()` trước
  khi gọi API. Trang như vậy không đọc được `searchParams`.
- Build không được cần backend (CI không có): phần đọc API không theo slug đặt sau `await connection()` trong `<Suspense>`.
- `cacheLife`: `expire` mới là độ cũ tối đa, không phải `revalidate`. Trang ít người xem có thể hiện dữ liệu cũ gần bằng
  `expire` cho khách đầu tiên.
- `images.maximumResponseBody` phải ≥ 5.242.880 (giới hạn tải lên của backend). Đặt 5.000.000 như ví dụ trong docs của
  Next thì ảnh sát 5MB lỗi 413.
- `next/image` không gọi được địa chỉ IP nội bộ (400) → ảnh đi qua rewrite `/api/images/*`, chỉ mở đường này, không mở cả
  `/api`. Không bật `dangerouslyAllowLocalIP`.
- Rewrite chốt `API_BASE_URL` lúc **build**, dữ liệu đọc biến này lúc **chạy**: hai lúc phải cùng giá trị.
- Vitest không chạy được Server Component `async` → trang kiểm bằng `npm run build` và chạy thật.
- Chạy chuỗi kiểm tra bằng `&&`, không dùng `;` — lỗi ở giữa phải dừng trước khi commit.
