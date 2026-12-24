import { setupServer } from "msw/node"

/** Máy chủ API giả dùng chung cho test. Mỗi test tự khai báo handler bằng server.use(...). */
export const server = setupServer()

/** Địa chỉ backend giả trong test. */
export const API = "http://api.test"
