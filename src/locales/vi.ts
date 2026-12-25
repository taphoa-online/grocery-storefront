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

  checkout: {
    title: "Thanh toán",
    summary: "Đơn hàng của bạn",
    submit: "Đặt hàng",
    pending: "Đang đặt hàng…",
    opening: "Đặt hàng thành công. Đang mở đơn hàng…",
    backToCart: "Về giỏ hàng",
    privacy: "Thông tin chỉ dùng để giao đơn hàng này.",
    freeShippingGap: (amount: string) =>
      `Mua thêm ${amount} để được miễn phí giao hàng.`,
    /** Khách tải lại trang khi chưa biết kết quả, giỏ đã trống. */
    maybePlaced:
      "Lần đặt hàng vừa rồi chưa nhận được kết quả, nhưng giỏ đã trống nên đơn có thể đã được đặt. Đừng vội đặt lại.",
    field: {
      recipientName: "Họ tên người nhận",
      phone: "Số điện thoại",
      addressLine: "Số nhà, tên đường",
      ward: "Phường, xã",
      province: "Tỉnh, thành phố",
      note: "Ghi chú cho cửa hàng",
    },
    required: {
      recipientName: "Nhập họ tên người nhận.",
      addressLine: "Nhập số nhà, tên đường.",
      ward: "Nhập phường hoặc xã.",
      province: "Nhập tỉnh hoặc thành phố.",
      note: "Nhập ghi chú.",
    },
    phoneInvalid: "Nhập số di động Việt Nam, vd. 0901234567.",
    tooLong: (max: number) => `Tối đa ${max} ký tự. Rút ngắn lại.`,
    badCharacters: "Có ký tự không dùng được. Xoá rồi gõ lại.",
    paymentMethod: "Cách thanh toán",
    paymentHint: {
      COD: "Trả tiền cho người giao hàng.",
      BANK_TRANSFER: "Mã QR và số tài khoản hiện ra sau khi đặt hàng.",
    },
    error: {
      invalid: "Có thông tin chưa đúng. Kiểm tra lại các ô rồi đặt hàng.",
      cartEmpty: "Giỏ hàng đang trống.",
      cartNotReady:
        "Có món vừa hết hàng hoặc ngừng bán. Xem lại giỏ hàng để đặt tiếp.",
      quoteChanged:
        "Giá hoặc giỏ hàng vừa thay đổi. Xem lại số tiền rồi bấm Đặt hàng lần nữa.",
      methodUnavailable:
        "Cách thanh toán vừa chọn không còn dùng được. Chọn lại rồi đặt hàng.",
      tooManyOrders:
        "Số điện thoại này đang có nhiều đơn chờ xác nhận. Chờ cửa hàng xác nhận rồi đặt tiếp.",
      stalePage: "Trang đã có bản mới. Tải lại trang rồi thử lại.",
      unknown:
        "Chưa rõ đơn đã được đặt chưa. Bấm Thử lại, đơn không bị đặt hai lần.",
      failed: "Chưa đặt được hàng. Bấm Đặt hàng lần nữa.",
    },
  },

  order: {
    placed: "Đặt hàng thành công.",
    title: "Đơn hàng",
    titleOf: (code: string) => `Đơn hàng ${code}`,
    keepCode: "Lưu lại mã đơn để tra cứu sau.",
    code: "Mã đơn",
    phone: "Số điện thoại đặt hàng",
    items: "Sản phẩm",
    subtotal: "Tiền hàng",
    discount: "Giảm giá",
    shippingFee: "Phí giao hàng",
    freeShipping: "Miễn phí",
    grandTotal: "Tổng cộng",
    payment: "Thanh toán",
    delivery: "Giao tới",
    noteOf: (note: string) => `Ghi chú: ${note}`,
    history: "Lịch sử đơn",
    status: {
      PENDING: "Chờ xác nhận",
      CONFIRMED: "Đã xác nhận",
      SHIPPING: "Đang giao",
      COMPLETED: "Hoàn thành",
      CANCELLED: "Đã huỷ",
      /** Trạng thái mà trang này chưa biết. */
      OTHER: "Đang xử lý",
    },
    statusNote: {
      waitShop: "Cửa hàng sẽ xác nhận đơn trước khi giao.",
      waitTransfer:
        "Đơn được xác nhận sau khi cửa hàng nhận được tiền. Tải lại trang để xem trạng thái mới.",
      preparing: "Cửa hàng đang chuẩn bị hàng.",
      willRefund: "Cửa hàng đã nhận tiền của đơn này và sẽ hoàn lại.",
      refunded: "Cửa hàng đã hoàn tiền.",
    },
    paymentMethod: {
      COD: "Trả tiền khi nhận hàng",
      BANK_TRANSFER: "Chuyển khoản ngân hàng",
    },
    paymentStatus: {
      PENDING: "Chưa thanh toán",
      SUCCEEDED: "Đã thanh toán",
      FAILED: "Không thanh toán",
      REFUNDED: "Đã hoàn tiền",
    },
    event: {
      PLACED: "Đã đặt hàng",
      CONFIRMED: "Cửa hàng đã xác nhận",
      PAYMENT_RECEIVED: "Đã nhận tiền",
      SHIPPED: "Bắt đầu giao",
      COMPLETED: "Hoàn thành",
      CANCELLED: "Đã huỷ",
      REFUNDED: "Đã hoàn tiền",
    },
    transfer: {
      title: "Chuyển khoản",
      qr: "Mã QR chuyển khoản",
      bank: "Ngân hàng",
      accountNumber: "Số tài khoản",
      accountName: "Chủ tài khoản",
      amount: "Số tiền",
      content: "Nội dung chuyển khoản",
      keepContent: "Chuyển đúng số tiền và nội dung để cửa hàng nhận ra đơn.",
      dueAt: (time: string) => `Chuyển trước ${time}. Quá hạn, đơn tự huỷ.`,
      overdue:
        "Đã quá hạn chuyển khoản, đơn sẽ tự huỷ trong ít phút. Không chuyển tiền cho đơn này nữa.",
    },
    lookup: {
      link: "Tra cứu đơn",
      title: "Tra cứu đơn hàng",
      description: "Nhập mã đơn và số điện thoại đã dùng khi đặt hàng.",
      submit: "Xem đơn hàng",
      pending: "Đang tìm…",
      failed: "Chưa tra cứu được. Kiểm tra kết nối rồi thử lại.",
      invalid: {
        code: "Mã đơn gồm DH và 8 chữ hoặc số, vd. DH7K2M9QXW.",
        phone: "Nhập số di động Việt Nam, vd. 0901234567.",
      },
    },
    cancel: {
      open: "Huỷ đơn",
      question: "Huỷ đơn hàng này?",
      alreadyPaid: "Nếu đã chuyển tiền thì giữ đơn và chờ cửa hàng xác nhận.",
      confirm: "Huỷ đơn",
      keep: "Giữ đơn",
      pending: "Đang huỷ…",
      done: "Đã huỷ đơn hàng.",
      /** Không biết đã huỷ hay chưa: không được báo là thất bại. */
      failed:
        "Chưa rõ đơn đã huỷ chưa. Kiểm tra kết nối rồi bấm Huỷ đơn lần nữa.",
    },
    error: {
      invalid: "Mã đơn hoặc số điện thoại chưa đúng dạng.",
      notFound: "Không tìm thấy đơn. Kiểm tra lại mã đơn và số điện thoại.",
      cannotCancel: "Cửa hàng đã xử lý đơn nên không tự huỷ được.",
      stalePage: "Trang đã có bản mới. Tải lại trang rồi thử lại.",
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
