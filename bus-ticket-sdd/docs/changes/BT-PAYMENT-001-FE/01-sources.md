# Tài liệu Nguồn tham chiếu (Referenced Sources)
# Mã Yêu cầu: BT-PAYMENT-001-FE - Quản lý Thanh toán phía Frontend

Tài liệu này ghi lại toàn bộ các nguồn thông tin tham chiếu, tài liệu thiết kế, sơ đồ và các tệp mã nguồn liên quan phục vụ cho quá trình hiện thực hóa giao diện quản lý thanh toán nội bộ.

---

## 1. Tài liệu Thiết kế & Đặc tả liên quan

- **BT-PAYMENT-001 SDD (Backend)**:
  - Đường dẫn: `C:\Doan\bus-ticket-sdd\docs\changes\BT-PAYMENT-001\`
  - Cung cấp: Đặc tả Database, API endpoints, ErrorCodes, và quy trình nghiệp vụ lưu trữ giao dịch thanh toán.
  
- **BT-BOOKING-001-FE SDD (Counter Booking)**:
  - Đường dẫn: `C:\Doan\bus-ticket-sdd\docs\changes\BT-BOOKING-001-FE\`
  - Cung cấp: Mô tả nghiệp vụ bán vé tại quầy của STAFF, cách hiển thị sơ đồ ghế và thông tin đặt vé trước khi thực hiện thanh toán.

---

## 2. API Endpoints Tham chiếu (Backend APIs)

Tất cả các API được phát triển trong ticket backend `BT-PAYMENT-001` và được frontend tích hợp qua `paymentApi.js`:

1. **Lấy danh sách thanh toán**:
   - `GET /api/v1/payments?page=...&size=...&keyword=...&method=...&provider=...&status=...&createdDateFrom=...&createdDateTo=...`
   - Role: `ADMIN`, `STAFF`
   - Response: `Page<PaymentResponse>`

2. **Lấy chi tiết thanh toán**:
   - `GET /api/v1/payments/{id}`
   - Role: `ADMIN`, `STAFF`
   - Response: `PaymentResponse`

3. **Lấy lịch sử thanh toán theo Booking**:
   - `GET /api/v1/payments/booking/{bookingId}`
   - Role: `ADMIN`, `STAFF`
   - Response: `List<PaymentResponse>`

4. **Xác nhận thanh toán tại quầy**:
   - `POST /api/v1/payments/counter-confirm`
   - Body: `CounterPaymentRequest` (`bookingId`, `method`, `amount`, `transactionRef`, `note`)
   - Role: `ADMIN`, `STAFF`
   - Response: `PaymentResponse`

---

## 3. Các tệp mã nguồn Frontend liên quan (Frontend Codebase Sources)

Dưới đây là các tệp mã nguồn hiện tại được đọc và sửa đổi hoặc tạo mới trong quá trình thực thi:

- **Tệp chỉnh sửa/tạo mới chính**:
  - [NEW] [paymentApi.js](file:///C:/Doan/bus-ticket-fe/src/api/paymentApi.js) &mdash; Lớp API kết nối backend.
  - [NEW] [PaymentListPage.jsx](file:///C:/Doan/bus-ticket-fe/src/pages/internal/payments/PaymentListPage.jsx) &mdash; Trang danh sách lịch sử giao dịch.
  - [NEW] [PaymentDetailPage.jsx](file:///C:/Doan/bus-ticket-fe/src/pages/internal/payments/PaymentDetailPage.jsx) &mdash; Trang chi tiết giao dịch.
  - [MODIFY] [BookingDetailPage.jsx](file:///C:/Doan/bus-ticket-fe/src/pages/internal/bookings/BookingDetailPage.jsx) &mdash; Tích hợp modal thanh toán và khung lịch sử thanh toán liên quan.
  - [MODIFY] [InternalSidebar.jsx](file:///C:/Doan/bus-ticket-fe/src/components/internal/InternalSidebar.jsx) &mdash; Thêm định hướng thanh toán nội bộ.
  - [MODIFY] [App.jsx](file:///C:/Doan/bus-ticket-fe/src/App.jsx) &mdash; Khai báo và bảo vệ các routes mới.

- **Thư viện dùng chung**:
  - `axiosClient.js` &mdash; Client gửi yêu cầu API.
  - `formatters.js` &mdash; Hàm định dạng tiền tệ `formatCurrency` sang VND.
