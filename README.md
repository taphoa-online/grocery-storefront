# grocery-storefront

Website bán hàng cho khách — website tạp hoá online (Next.js, TypeScript, Tailwind CSS).

## Yêu cầu

- Node 24 — dự án có `.nvmrc`, chạy `nvm use` trong thư mục dự án
- Dùng **npm** (không dùng yarn/pnpm — chỉ commit `package-lock.json`)

## Chạy

```bash
nvm use
npm install
cp .env.example .env   # lần đầu
npm run dev
```

Mở http://localhost:3000

## Lệnh khác

| Việc | Lệnh |
|---|---|
| Chạy test | `npm test` (hoặc `npm run test:watch`) |
| Kiểm tra lint | `npm run lint` |
| Kiểm tra kiểu | `npm run typecheck` |
| Định dạng code | `npm run format` (kiểm không sửa: `npm run format:check`) |
| Build production | `npm run build` |
| Chạy bản build | `npm start` |

## Khi deploy

- **HTTPS bắt buộc**: cookie giỏ hàng là `__Host-cart`, trình duyệt chỉ nhận qua https (trừ `localhost`).
- **Reverse proxy** phải chuyển đúng tên miền khách thấy trong `Host` hoặc `X-Forwarded-Host`. Sai thì Next từ chối mọi
  thao tác giỏ hàng (chống CSRF): trang vẫn xem được nhưng khách không thêm được món. Ví dụ với nginx:

  ```nginx
  proxy_set_header Host $host;
  ```

  Tên miền có cổng riêng (vd. `:8443`) thì dùng `$http_host`.
- **Chạy nhiều máy chủ Next**: dùng chung một bản build, hoặc đặt cùng `NEXT_SERVER_ACTIONS_ENCRYPTION_KEY` lúc build.

## Tài liệu

| Tài liệu | Nội dung |
|---|---|
| [`DESIGN.md`](DESIGN.md) | Hệ thiết kế: màu, chữ, bố cục, thành phần, trạng thái. Phần 1 dùng chung với `grocery-cms` |
| [`CLAUDE.md`](CLAUDE.md) | Quy ước dự án: cấu trúc, gọi API, lỗi, cache, ảnh, chữ giao diện, git |
| `../grocery-backend/docs/api/` | Hợp đồng API của từng tính năng |
| [`docs/design-ref/`](docs/design-ref/) | Tài liệu tham khảo bên ngoài — không phải thiết kế của dự án |
