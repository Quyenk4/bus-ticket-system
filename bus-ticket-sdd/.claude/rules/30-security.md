# 🔒 30 - Security & Data Protection Policy

### 🔑 Authentication & Session
- **JWT Security:** Token sử dụng để xác thực phải bao gồm `expiration` hợp lý và được ký bằng thuật toán bảo mật cao.
- **API Protection:** Các API thực hiện đặt vé và thanh toán bắt buộc phải yêu cầu Login (`isAuthenticated`).
- **Signature Verification:** API Callback từ VNPay bắt buộc phải thực hiện kiểm tra chữ ký số để tránh giả mạo request.

### 🚦 Role-Based Access Control (RBAC)
- **ADMIN:** Toàn quyền quản lý Tuyến xe, Chuyến xe, Xe và Nhân viên.
- **STAFF:** Quản lý tại quầy, thực hiện bán vé trực tiếp cho khách và hỗ trợ soát vé.
- **USER:** Truy cập công cộng để tra cứu lịch trình và đặt vé trực tuyến.

### 🛡️ Data Guard Rules
- **Secret Protection:** Không bao giờ trả về `password`, `secret_key`, hoặc `vnp_HashSecret` trong bất kỳ JSON response nào.
- **Input Sanitization:** Sử dụng `@Valid` và `@NotBlank/@NotNull` cho toàn bộ Request Body. Không bao giờ tin tưởng dữ liệu gửi từ trình duyệt mà không kiểm tra lại ở Backend.