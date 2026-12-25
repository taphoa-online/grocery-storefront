# DESIGN.md — Tạp hoá Online (trang bán hàng)

> Trạng thái: **đã duyệt 2026-12-24** (v1.0). Giá trị token ở `src/styles/tokens.css`, class Tailwind ở
> `src/app/globals.css`.

Đối tượng: khách mua hàng tạp hoá, phần lớn dùng điện thoại. Việc chính: **tìm đúng món, thấy rõ ảnh, giá,
đơn vị bán và còn hàng hay không**. Trang làm cho màn hình nhỏ trước, ảnh sản phẩm là phần nổi nhất.

- **Phần 1** chép nguyên văn từ `DESIGN.md` v1.1 của `grocery-cms`. Không sửa riêng ở đây: đổi lõi thì sửa cả hai
  repo. Ví dụ về bảng, form, nút "Lưu" trong Phần 1 là của CMS.
- **Phần 2 trở đi** là riêng của trang bán hàng; chỗ nào khác Phần 1 thì theo Phần 2 (xem 2.1).
- `docs/design-ref/airbnb.md` chỉ để tham khảo bố cục, **không** phải thiết kế của dự án.

---

## Phần 1 — Lõi thương hiệu (dùng chung CMS và storefront)

### 1.1 Màu thương hiệu: xanh lá dong

Shopify dùng aloe `#C1FBD4` và pistachio `#D4F9E0` làm **nền**, không bao giờ để chữ lên đó dưới
dạng nút đặc. Tạp hoá cần một màu xanh **đặc** cho nút "Lưu", "Thêm vào giỏ" với chữ trắng, nên
giữ nguyên hai màu đó làm sắc nhạt và thêm một màu đậm cùng họ:

| Token | Hex | Dùng cho | Tương phản |
|---|---|---|---|
| `brand-600` | `#166B40` | Nút chính, link, vòng focus, icon trạng thái "đang hiển thị" | trắng 6.54:1 |
| `brand-700` | `#125A36` | Hover nút chính | trắng 8.26:1 |
| `brand-800` | `#0E4A2C` | Nhấn giữ; chữ trên nền xanh nhạt | trên brand-100 9.06:1 |
| `brand-200` | `#C1FBD4` | Aloe: chip nổi bật, nút phụ nhấn mạnh (chữ `brand-800`) | — |
| `brand-100` | `#D4F9E0` | Pistachio: dòng đang chọn trong bảng | — |
| `brand-50` | `#EDFAF1` | Hover dòng, nền dòng danh mục gốc | — |
| `brand-300` | `#86D3A4` | "Gân lá" nối danh mục con trong cây (chỉ trang trí) | 1.77:1 — không chứa chữ |

Tên gợi nhớ "lá dong": màu lá gói bánh chưng — quen với người Việt, đậm, không neon. Tránh xanh
"acid" sáng (dễ thành công nghệ/fintech) và xanh ngả teal (dễ thành y tế).

Quy tắc:
- Xanh đặc chỉ dành cho **một** hành động chính mỗi vùng màn hình. Hành động khác dùng nút viền hoặc nút chữ.
- Sắc nhạt (50/100/200) là **nền**, chữ trên đó luôn `brand-800` hoặc `ink`, không bao giờ trắng.
- Không dùng gradient. Không dùng xanh làm màu chữ thân bài (chỉ link và trạng thái).

### 1.2 Trung tính

Dùng thang zinc như shade ladder của Shopify, nhưng chữ chính là `#18181B` thay vì đen tuyền: bảng
dày chữ đen thuần trên trắng gây chói. `ink-3` (`#71717A`) chỉ cho placeholder và gợi ý ≥ 13px.
Viền ô nhập dùng `#8A8A93` (3.42:1) để đạt yêu cầu tương phản thành phần không phải chữ; hairline
`#E4E4E7` chỉ dùng cho đường kẻ bảng và viền thẻ.

### 1.3 Màu trạng thái

| Trạng thái | Nền | Chữ | Đậm (viền/icon/nút) | Dùng cho |
|---|---|---|---|---|
| success | `#EDFAF1` | `#0E4A2C` | `#166B40` | Badge "Đang hiển thị", toast "Đã lưu" |
| warning | `#FEF0C7` | `#93370D` | `#B54708` | "Ẩn theo danh mục cha", sắp chạm giới hạn |
| danger | `#FEF3F2` | `#912018` | `#B42318` | Lỗi form, nút Xoá, banner lỗi |
| info | `#EFF4FF` | `#1849A9` | `#175CD3` | Banner xung đột phiên bản (409), thông tin trung tính cần chú ý |
| neutral | `#F4F4F5` | `#3F3F46` | `#52525B` | Badge "Đang ẩn" |

Mọi cặp chữ/nền ≥ 6:1. Trạng thái **luôn đi kèm chữ hoặc icon**, không chỉ dựa vào màu.
Success trùng họ màu với thương hiệu — chủ ý: "đang bán được" chính là trạng thái thương hiệu.

### 1.4 Chữ: Inter Variable có tiếng Việt

- Gói: `@fontsource-variable/inter` (thay `@fontsource-variable/geist` mặc định của shadcn — Geist
  cũng có subset tiếng Việt, nhưng chọn Inter để lõi thương hiệu dùng chung với storefront và khớp tài
  liệu tham khảo). CSS của gói khai báo `unicode-range` nên trình duyệt chỉ tải subset trang thật sự
  dùng (giao diện tiếng Việt: `latin` + `vietnamese`). Đã cài; `src/index.css` dùng `'Inter Variable'`.
- Một họ chữ cho mọi vai trò; phân cấp bằng cỡ và độ đậm (420 / 450 / 550 / 600), không thêm họ chữ thứ hai.
- **Không bật `ss03`** như Shopify: chưa kiểm chứng với dấu chồng (ễ, ậ, ượ). Chỉ bật
  `font-feature-settings: "tnum"` cho cột số (thứ tự, số đếm, thời gian) để số thẳng hàng.
- Line-height tối thiểu 1.25 cho mọi cỡ: dấu chồng tiếng Việt bị cắt nếu đặt 1.0 như display của Shopify.
- Không viết hoa toàn bộ cho nhãn, không eyebrow chữ hoa phía trên tiêu đề (Shopify có, ta bỏ).
  Viết hoa đầu câu cho mọi nút, tiêu đề, nhãn: "Thêm danh mục", không "Thêm Danh Mục".

Thang chữ CMS (base 14px vì bảng dày): `page-title` 24/32 · `section-title` 18/26 · `body` 14/20 ·
`caption` 13/20 · `table-head` 13/20 đậm 550. Storefront dùng base 16px và có thêm `display`.

### 1.5 Hình khối

- **Nút có chữ luôn bo tròn hẳn (pill)** — giữ từ Shopify, là dấu hiệu nhận diện chung CMS và storefront.
  Nút chỉ có icon: vuông bo 8px, 32×32.
- Ô nhập, select: bo 8px. Khung bảng, thẻ, sheet, dialog: bo 12px.
- Bảng và thẻ **không đổ bóng**, chỉ có hairline. Bóng chỉ cho lớp nổi (popover, sheet, dialog).

### 1.6 Giọng văn

- Động từ cụ thể, câu ngắn, giọng hệ thống không xưng "chúng tôi", không xin lỗi.
- Một hành động giữ một tên xuyên suốt: nút "Lưu thay đổi" → toast "Đã lưu thay đổi".
- Lỗi nói rõ chuyện gì xảy ra **và** làm gì tiếp: "Tên này đã có ở danh mục khác. Đổi tên để tiếp tục."
- Gọi theo ngôn ngữ người dùng: "đường dẫn" (không "slug"), "hiển thị với khách" (không "visible").

---

## Phần 2 — Phong cách trang bán hàng

### 2.1 Khác gì so với Phần 1

| Mục | CMS | Trang bán hàng |
|---|---|---|
| Cỡ chữ gốc | 14px | 16px |
| Nút có chữ | Cao 36px | Cao 44px (vùng bấm cho ngón tay) |
| Nạp font | Gói `@fontsource-variable/inter` | `next/font/google` (Inter, `latin` + `vietnamese`): tải lúc build, phục vụ từ máy chủ của mình |
| Bố cục | Máy tính trước | Điện thoại trước |

Chỉ có giao diện sáng, như CMS.

### 2.2 Lấy gì, bỏ gì từ Airbnb

| Lấy (bố cục) | Bỏ |
|---|---|
| Thẻ ưu tiên ảnh: ảnh vuông 1:1, chữ nằm dưới, thẻ không viền không bóng | Màu Rausch, font Cereal, logo, biểu tượng vẽ tay |
| Dải danh mục ngang, cuộn được trên điện thoại | Thanh tìm kiếm lớn (tìm kiếm chưa có trong lộ trình) |
| Trang chi tiết 2 cột, khối giá dính bên phải; điện thoại thành thanh dưới | Tim yêu thích, điểm đánh giá, nhãn "NEW" |
| Vùng lớn cách rộng, lưới thẻ sít | Ảnh cắt tràn khung: bao bì phải thấy trọn |
| Chân trang nền trắng, chia cột | 1 cột trên điện thoại: quá thưa với hàng tạp hoá |

### 2.3 Khung trang và lưới

- Đầu trang dưới 416px không đủ chỗ cho "Tra cứu đơn": liên kết này chỉ còn ở chân trang (chân trang luôn có).
- Khung rộng tối đa **1280px** tính cả đệm hai bên, căn giữa. Đệm 16px (dưới 640px), 24px (từ 640px), 32px (từ 1024px).
- Vùng lớn cách nhau 32px trên điện thoại, 48px từ 1024px.
- Lưới sản phẩm, khe ngang 16px, khe dọc 24px:

| Bề rộng màn hình | Số cột | Ảnh hiển thị khoảng |
|---|---|---|
| < 640px | 2 | 50vw |
| 640–1023px | 3 | 33vw |
| 1024–1279px | 4 | 25vw |
| ≥ 1280px | 5 | 230px |

```
┌──────────────────────────────────────────────┐
│ Tạp hoá Online       Tra cứu đơn  Giỏ hàng 2 │  đầu trang 64px, nền trắng, hairline dưới, dính khi cuộn
├──────────────────────────────────────────────┤
│ (Đồ uống) (Gia vị) (Bánh kẹo) (Mì gói)  →    │  dải danh mục
│                                              │
│ Đồ uống                                      │  page-title
│ ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐  │
│ │  ảnh   │ │  ảnh   │ │  ảnh   │ │  ảnh   │  │
│ └────────┘ └────────┘ └────────┘ └────────┘  │
│ Coca-Cola   Bia Sài…   Sữa tươi   Trà xanh   │
│ 10.000đ/lon 14.000đ…   Hết hàng   …          │
│            ‹ Trước  1 [2] 3  Sau ›           │
├──────────────────────────────────────────────┤
│ Chân trang                                   │
└──────────────────────────────────────────────┘
```

### 2.4 Chữ

| Token | Cỡ / dòng | Độ đậm | Dùng cho |
|---|---|---|---|
| `display` | 40/48, dưới 640px là 28/36 | 650 | Câu lớn ở trang chủ, tối đa một lần mỗi trang |
| `page-title` | 24/32 | 600 | Tiêu đề trang, tên sản phẩm ở trang chi tiết |
| `section-title` | 18/26 | 600 | Tiêu đề từng vùng |
| `body-lg` | 16/24 | 420 | Chữ mặc định, mô tả; tên trên thẻ từ 640px |
| `body` | 14/20 | 420 | Chữ phụ; tên trên thẻ dưới 640px |
| `body-strong` | 14/20 | 550 | Nhãn, chip danh mục |
| `caption` | 13/20 | 450 | Đơn vị, thương hiệu, chân trang |
| `price` | 16/24 | 650 | Giá trên thẻ |
| `price-lg` | 28/36 | 650 | Giá ở trang chi tiết |

Đoạn mô tả rộng tối đa 65 ký tự mỗi dòng. Giá dùng số thẳng hàng (`tnum`).

### 2.5 Thành phần

**Nút**: cao 44px, đệm ngang 20px, pill, chữ 16px đậm 550.

| Biến thể | Nền | Chữ | Viền |
|---|---|---|---|
| primary | `brand-600` → hover `brand-700` → nhấn `brand-800` | trắng | — |
| secondary | trắng → hover `surface-2` | `ink` | `border-input` |
| danger | `danger-strong` → hover `danger-fg` | trắng | — |

Focus: vòng 2px `brand-600`, cách 2px, áp dụng cho mọi phần tử bấm được.

**Chip danh mục**: pill, cao 44px, nền `surface-2`, chữ `ink`; hover `brand-50`. Đang chọn: nền `brand-100`, chữ
`brand-800`, có `aria-current`. Dải cuộn ngang bằng ngón tay hoặc bàn phím, chip cuối bị cắt một phần để thấy còn nữa.

**Thẻ sản phẩm**:
- Khung ảnh vuông, nền trắng, hairline, bo 12px; ảnh `object-contain`, đệm 8px. Nền trắng để ảnh chụp nền trắng liền khung.
- Dưới ảnh: tên (tối đa 2 dòng rồi "…"), giá và đơn vị: **10.000đ** / lon. Giá màu `ink`, đơn vị `ink-2`.
- Hết hàng: badge neutral "Hết hàng" cạnh giá. Không làm mờ ảnh hay chữ, không che bao bì.
- Cả thẻ là một liên kết. Hover: viền khung ảnh đổi sang `border-input`, tên gạch chân. Không phóng to, không bóng.

**Trang chi tiết**:

```
Đồ uống › Nước ngọt
┌──────────────────────────┐  Coca-Cola
│                          │  Coca-Cola lon 330ml
│           ảnh            │  10.000đ / lon
│                          │  Còn hàng
└──────────────────────────┘
[1] [2] [3] [4]
Mô tả…
```

- Từ 1024px: ảnh bên trái tối đa 640px, cột phải 360px dính khi cuộn. Dưới đó một cột, giá, số lượng
  và nút "Thêm vào giỏ" nằm ở thanh dính dưới màn hình.
- Ảnh nhỏ 64px, vùng bấm đủ 44px, ảnh đang xem viền 2px `brand-600` + `aria-current`. Một ảnh thì không hiện dải ảnh nhỏ.
- "Còn hàng" badge success, "Hết hàng" badge neutral. Không hiện số tồn (API không trả).
- Không có mô tả hoặc thương hiệu thì bỏ hẳn vùng đó, không ghi "Đang cập nhật".

**Ô nhập**: cao 44px, bo 8px, viền `border-input`, chữ 16px (nhỏ hơn thì iPhone tự phóng to trang). Nhãn luôn hiện phía
trên, không dùng placeholder thay nhãn; ô không bắt buộc ghi "(không bắt buộc)". Lỗi: viền `danger-strong`, câu lỗi
`danger-fg` ngay dưới ô, nối bằng `aria-describedby`.

**Ô số lượng**: nút −, ô số, nút +, mỗi phần cao 44px, chung một viền bo 8px. Gõ được trực tiếp, từ 1 đến 99; số không hợp lệ
thì trả về số cũ khi rời ô. Nút − khoá ở 1: bỏ món bằng nút "Bỏ" riêng, không bỏ nhầm khi giảm.

**Khối thông báo**: bo 8px, nền và chữ theo trạng thái (1.3), nằm cạnh chỗ vừa bấm, không dùng toast tự tắt. Đọc được bằng trình đọc
màn hình (`role="status"`, lỗi dùng `role="alert"`).

**Dòng trong giỏ**: ảnh 80px, tên (liên kết), giá và đơn vị, ô số lượng, thành tiền, nút "Bỏ". Giá đổi: giá cũ gạch ngang kèm chữ
"Giá vừa đổi". Món chưa mua được: khối thông báo warning ngay dưới tên, không có thành tiền. Không làm mờ dòng.

**Bảng tiền**: tiền hàng, phí giao, tổng cộng (`price-lg`). Từ 1024px nằm cột phải 360px, dính khi cuộn. Mọi số lấy từ backend.

**Form đặt hàng**: một cột, tối đa 640px. Gửi lỗi thì focus vào ô sai đầu tiên và giữ nguyên mọi thứ đã nhập.

**Mã QR chuyển khoản**: 240px, đen trên trắng, viền trắng 4 ô, luôn kèm số tài khoản, số tiền, nội dung bằng chữ,
chạm vào là chọn hết để sao chép. Quá hạn chuyển khoản thì không hiện mã nữa.

**Huỷ đơn**: nút secondary; bấm thì hỏi lại ngay tại chỗ, nút danger "Huỷ đơn" cạnh nút "Giữ đơn".

**Phân trang**: liên kết thật, tối đa 7 ô như CMS, trang hiện tại nền `brand-100` + `aria-current`. Một trang thì ẩn.

### 2.6 Ảnh

- Luôn qua `next/image`, có `sizes` khớp bảng 2.3. Trang chi tiết:
  `(min-width: 1280px) 640px, (min-width: 1024px) 55vw, 100vw`.
- Khung giữ sẵn chỗ nên ảnh về không xô bố cục. Chỉ ảnh lớn đầu tiên của trang tải ngay, còn lại tải khi sắp thấy.
- Chưa có ảnh, địa chỉ lạ hoặc ảnh lỗi: khung `surface-2` + biểu tượng ảnh `ink-3`, cùng kích thước.
- Chữ thay thế: trên thẻ để trống vì tên nằm ngay dưới; ở trang chi tiết là "<tên>, ảnh <số>".

### 2.7 Trạng thái

| Tình huống | Hiển thị |
|---|---|
| Đang tải | Khung xám `surface-2` đúng hình nội dung, không vòng quay toàn trang; tắt lấp lánh khi `prefers-reduced-motion` |
| Danh mục chưa có sản phẩm | "Danh mục này chưa có sản phẩm." + liên kết "Xem danh mục khác" |
| Không tìm thấy (`PRODUCT_NOT_FOUND`, `CATEGORY_NOT_FOUND`, sai đường dẫn) | HTTP 404: "Không tìm thấy trang này." · "Sản phẩm hoặc danh mục có thể đã ngừng bán." · nút "Về trang chủ" |
| Lỗi máy chủ, mất mạng, quá giờ | "Chưa tải được trang." · "Kiểm tra kết nối rồi thử lại." · nút "Thử lại" · "Mã tra cứu: …" khi có |
| Thiếu ảnh | Mục 2.6 |
| Giỏ trống | "Giỏ hàng đang trống." + nút "Xem sản phẩm" |
| Đang gửi | Nút khoá và đổi chữ ("Đang thêm…", "Đang đặt hàng…"), phần còn lại của trang vẫn dùng được |
| Chưa rõ kết quả đặt hàng (mất mạng, quá giờ) | Khoá form, giữ thông tin, nút "Thử lại" gửi đúng yêu cầu cũ. Không báo "đặt hàng thất bại" vì đơn có thể đã tạo |

Rẽ nhánh theo `code`, không hiện `detail` của backend.

### 2.8 Chất lượng nền

Mỗi trang một `h1`; có liên kết "Tới nội dung chính" khi bấm Tab. Vùng bấm ≥ 44×44. Tương phản chữ ≥ 4.5:1. Dùng
được ở bề rộng 320px và khi phóng to 200%. Xem thật ở 375, 768, 1024, 1280px với tên dài đủ 200 ký tự.

---

## Phần 3 — Quyết định nghiệp vụ

Duyệt ngày 2026-12-24. Mục "tạm chốt" vẫn cần chủ cửa hàng hoặc BA xác nhận trước khi mở bán.

| # | Câu hỏi | Quyết định | Trạng thái |
|---|---|---|---|
| 1 | Giá, còn hàng hiện chậm bao lâu? | Thường khoảng 1 phút, tối đa 5 phút. Backend lỗi: trang danh mục, sản phẩm đã có người xem vẫn hiện dữ liệu cũ, có thể quá 5 phút; trang khác báo lỗi kèm "Thử lại" | **Tạm chốt** |
| 2 | Tên, logo | Chữ "Tạp hoá Online"; favicon chữ "T" trắng trên nền `brand-600` | Chốt, thay khi có logo |
| 3 | Chân trang | Tên cửa hàng, liên kết các danh mục gốc và "Tra cứu đơn". Địa chỉ, điện thoại, chính sách: chưa có | **Tạm chốt** |
| 4 | Trang chủ | Dải danh mục; tối đa 6 danh mục gốc đầu tiên, mỗi mục 4–5 sản phẩm mới nhất và "Xem tất cả"; mục trống thì ẩn | Chốt |
| 5 | Nút ở trang sản phẩm | Ô số lượng và "Thêm vào giỏ"; hết hàng thì khoá nút. Chưa có nút thêm nhanh trên thẻ sản phẩm | Chốt (2026-12-25) |
| 6 | Sản phẩm hết hàng | Giữ nguyên vị trí, badge "Hết hàng", vẫn xem được chi tiết | Chốt |
| 7 | Sắp xếp, lọc | Chưa có. Mới thêm đứng trước; thu hẹp bằng danh mục con | Chốt |
| 8 | Đường dẫn | `/danh-muc/<slug>`, `/san-pham/<slug>`, trang sau: `/danh-muc/<slug>/trang/<số>` | Chốt trước khi ra mắt |

Giỏ hàng và đặt hàng, duyệt ngày 2026-12-25:

| # | Câu hỏi | Quyết định | Trạng thái |
|---|---|---|---|
| 9 | Khách liên hệ cửa hàng bằng cách nào? | Chưa có số điện thoại hay Zalo, nên câu lỗi chưa nhắc "liên hệ cửa hàng" | **Phải có trước khi mở bán** |
| 10 | Khu vực giao | Chưa giới hạn, một mức phí. Không hứa thời gian giao | **Tạm chốt** |
| 11 | Tỉnh, phường | Khách gõ, có tự điền của trình duyệt | Chốt |
| 12 | Sau khi bấm "Thêm vào giỏ" | Ở lại trang, báo "Đã thêm vào giỏ" kèm liên kết "Xem giỏ hàng" | Chốt |
| 13 | Số trên biểu tượng giỏ | Số món, không phải tổng số lượng | Chốt |
| 14 | Cách thanh toán chọn sẵn | Trả tiền khi nhận hàng (COD) | Chốt |
| 15 | Nhớ đơn trên máy khách | 24 giờ, sau đó nhập lại số điện thoại | Chốt |
| 16 | Nhớ tên, địa chỉ cho lần sau | Không, chờ tính năng tài khoản | Chốt |
| 17 | Câu về dữ liệu cá nhân ở form đặt hàng | "Thông tin chỉ dùng để giao đơn hàng này." | **Tạm chốt**, cần người am hiểu luật xác nhận |
