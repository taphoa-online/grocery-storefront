# grocery-storefront

Website bán hàng cho khách — website tạp hoá online (Next.js, TypeScript, Tailwind CSS).

## Yêu cầu

- Node 24 — dự án có `.nvmrc`, chạy `nvm use` trong thư mục dự án
- Dùng **npm** (không dùng yarn/pnpm — chỉ commit `package-lock.json`)

## Chạy

```bash
nvm use
npm install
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
