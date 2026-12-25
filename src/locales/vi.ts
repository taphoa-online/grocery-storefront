/**
 * Toàn bộ chữ hiển thị của trang bán hàng (tiếng Việt). Component không viết chữ thẳng trong code — ESLint chặn
 * chuỗi có dấu tiếng Việt ngoài thư mục src/locales. Import qua `t` từ "@/locales".
 *
 * Giọng văn theo DESIGN.md 1.6: câu ngắn, viết hoa đầu câu, lỗi nói rõ chuyện gì xảy ra và làm gì tiếp.
 * Câu có biến viết dạng hàm.
 */
export const vi = {
  app: {
    /** Thay khi có thương hiệu (DESIGN.md Phần 3, câu 2). */
    name: "Tạp hoá Online",
    description: "Cửa hàng tạp hoá trực tuyến.",
  },

  common: {
    home: "Trang chủ",
    breadcrumb: "Đường dẫn",
    pagination: {
      label: "Phân trang",
      previous: "Trang trước",
      next: "Trang sau",
      page: (page: number) => `Trang ${page}`,
    },
    loading: "Đang tải…",
    retry: "Thử lại",
    retrying: "Đang thử lại…",
    backHome: "Về trang chủ",
    skipToContent: "Tới nội dung chính",
    traceId: (id: string) => `Mã tra cứu: ${id}`,
    /** Tiền Việt Nam; `amount` đã có dấu phân cách. */
    vnd: (amount: string) => `${amount}đ`,
    optional: "(không bắt buộc)",
  },

  quantity: {
    label: (name: string) => `Số lượng ${name}`,
    input: "Số lượng",
    decrease: "Giảm",
    increase: "Tăng",
  },

  home: {
    categories: "Danh mục sản phẩm",
    viewAll: "Xem tất cả",
    viewAllOf: (name: string) => `Xem tất cả ${name}`,
    /** Chưa có danh mục hoặc sản phẩm nào đang bán. */
    preparing: "Cửa hàng đang được chuẩn bị.",
  },

  category: {
    pageTitle: (name: string, page: number) => `${name} - Trang ${page}`,
    children: "Danh mục con",
    empty: "Danh mục này chưa có sản phẩm.",
    browseOthers: "Xem danh mục khác",
  },

  product: {
    perUnit: (unit: string) => `/ ${unit}`,
    inStock: "Còn hàng",
    outOfStock: "Hết hàng",
    description: "Mô tả",
    images: "Ảnh sản phẩm",
    imageAlt: (name: string, position: number) => `${name}, ảnh ${position}`,
    showImage: (position: number) => `Xem ảnh ${position}`,
  },

  cart: {
    title: "Giỏ hàng",
    linkWithCount: (count: number) => `Giỏ hàng, ${count} món`,
    addToCart: "Thêm vào giỏ",
    adding: "Đang thêm…",
    added: "Đã thêm vào giỏ.",
    /** Giá trên trang sản phẩm đã cũ; `price` là giá đang bán. */
    priceNow: (price: string) => `Giá vừa đổi, hiện là ${price}.`,
    view: "Xem giỏ hàng",
    empty: "Giỏ hàng đang trống.",
    browse: "Xem sản phẩm",
    quantityOf: (quantity: number) => `Số lượng: ${quantity}`,
    changeTo: (quantity: number) => `Đổi thành ${quantity}`,
    saving: "Đang lưu…",
    remove: "Bỏ",
    removeItem: (name: string) => `Bỏ ${name} khỏi giỏ`,
    removing: "Đang bỏ…",
    removed: (name: string) => `Đã bỏ ${name} khỏi giỏ.`,
    oldPrice: "Giá cũ",
    priceChanged: "Giá vừa đổi",
    summary: "Tiền hàng",
    subtotal: "Tiền hàng",
    shippingExcluded: "Chưa gồm phí giao hàng.",
    notReady: "Có món chưa mua được, chưa tính vào tiền hàng.",
    problem: {
      notEnough: "Không còn đủ số lượng này. Giảm số lượng để mua.",
      outOfStock: "Món này đang hết hàng.",
      unavailable: "Món này đã ngừng bán.",
    },
    error: {
      onlyLeft: (max: number) => `Chỉ còn ${max}.`,
      onlyLeftWithCart: (max: number) =>
        `Chỉ còn ${max}, tính cả số đã có trong giỏ.`,
      notEnough: "Không còn đủ số lượng này. Giảm số lượng rồi thử lại.",
      outOfStock: "Món này vừa hết hàng.",
      tooManyItems: "Giỏ đã đầy. Bỏ bớt món rồi thêm lại.",
      tooManyOfItem: "Món này trong giỏ đã gần mức tối đa. Giảm số lượng thêm.",
      unavailable: "Món này đã ngừng bán.",
      notInCart: "Món này không còn trong giỏ.",
      stalePage: "Trang đã có bản mới. Tải lại trang rồi thử lại.",
      /** Không biết đã ghi hay chưa: không được báo là thất bại. */
      unknown: {
        add: "Chưa rõ đã thêm vào giỏ chưa. Bấm Thử lại, món không bị cộng hai lần.",
        update: "Chưa lưu được số lượng. Kiểm tra kết nối rồi thử lại.",
        remove: "Chưa bỏ được món này. Kiểm tra kết nối rồi bấm Bỏ lần nữa.",
      },
      failed: {
        add: "Chưa thêm được vào giỏ. Tải lại trang rồi thử lại.",
        update: "Chưa lưu được số lượng. Tải lại trang rồi thử lại.",
        remove: "Chưa bỏ được món này. Tải lại trang rồi thử lại.",
      },
    },
  },

  footer: {
    categories: "Danh mục sản phẩm",
  },

  notFound: {
    title: "Không tìm thấy trang này.",
    description: "Sản phẩm hoặc danh mục có thể đã ngừng bán.",
  },

  loadError: {
    title: "Chưa tải được trang.",
    description: "Kiểm tra kết nối rồi thử lại.",
  },

  /** Lỗi cấu hình, chỉ lập trình viên thấy khi build hoặc khởi động. */
  env: {
    missing: (name: string) =>
      `Thiếu biến môi trường ${name}. Sao chép .env.example thành .env rồi chạy lại.`,
    invalid: (name: string) =>
      `Biến môi trường ${name} phải là địa chỉ http(s) không kèm đường dẫn, vd. http://localhost:8080.`,
  },
}
