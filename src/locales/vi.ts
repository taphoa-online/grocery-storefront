/**
 * Toàn bộ chữ hiển thị của trang bán hàng (tiếng Việt). Component không viết chữ thẳng trong code — ESLint chặn
 * chuỗi có dấu tiếng Việt ngoài thư mục src/locales. Import qua `t` từ "@/locales".
 *
 * Giọng văn theo DESIGN.md 1.6: câu ngắn, viết hoa đầu câu, lỗi nói rõ chuyện gì xảy ra và làm gì tiếp.
 * Câu có biến viết dạng hàm.
 */
export const vi = {
  common: {
    /** Tiền Việt Nam; `amount` đã có dấu phân cách. */
    vnd: (amount: string) => `${amount}đ`,
  },

  /** Lỗi cấu hình, chỉ lập trình viên thấy khi build hoặc khởi động. */
  env: {
    missing: (name: string) =>
      `Thiếu biến môi trường ${name}. Sao chép .env.example thành .env rồi chạy lại.`,
    invalid: (name: string) =>
      `Biến môi trường ${name} phải là địa chỉ http(s) không kèm đường dẫn, vd. http://localhost:8080.`,
  },
}
