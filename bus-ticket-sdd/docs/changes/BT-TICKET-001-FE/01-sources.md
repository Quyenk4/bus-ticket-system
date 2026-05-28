# Tài liệu Danh mục Mã nguồn Thay đổi (Source Code Changes)
# Mã Yêu cầu: BT-TICKET-001-FE - Quản lý Vé Xe phía Frontend

Tài liệu này tổng hợp danh sách các tệp tin mã nguồn được tạo mới, chỉnh sửa và cấu hình trong dự án Frontend `bus-ticket-fe` để phục vụ phân hệ quản lý vé xe điện tử.

---

## 1. Tệp tin Tạo mới (New Files)

### 1.1. API Service Layer
- **Đường dẫn**: [ticketApi.js](file:///C:/Doan/bus-ticket-fe/src/api/ticketApi.js)
- **Chức năng**: Khai báo các đầu API Client sử dụng `axiosClient` giao tiếp với Backend để thực hiện truy vấn, soát vé, hủy vé và phát hành lại vé.

### 1.2. Màn hình Chức năng (Pages)
- **Đường dẫn**: [TicketListPage.jsx](file:///C:/Doan/bus-ticket-fe/src/pages/internal/tickets/TicketListPage.jsx)
- **Chức năng**: Giao diện danh sách vé xe điện tử tích hợp bộ lọc Applied-Filter, phân trang và skeleton loading.
- **Đường dẫn**: [TicketDetailPage.jsx](file:///C:/Doan/bus-ticket-fe/src/pages/internal/tickets/TicketDetailPage.jsx)
- **Chức năng**: Giao diện chi tiết vé xe điện tử, tích hợp nghiệp vụ check-in, hủy vé, hiển thị QR payload dạng monospace, và thẻ in vé vật lý qua `window.print()`.

---

## 2. Tệp tin Chỉnh sửa (Modified Files)

### 2.1. Định nghĩa Route chính
- **Đường dẫn**: [App.jsx](file:///C:/Doan/bus-ticket-fe/src/App.jsx)
- **Chức năng**: Import các trang vé xe mới và đăng ký các Route nội bộ được bảo vệ (`admin/tickets` và `admin/tickets/:id`) chỉ cho phép vai trò `ADMIN` và `STAFF` truy cập.

### 2.2. Thanh điều hướng Sidebar
- **Đường dẫn**: [InternalSidebar.jsx](file:///C:/Doan/bus-ticket-fe/src/components/internal/InternalSidebar.jsx)
- **Chức năng**: Đổi trạng thái mục "Quản lý vé" từ `disabled: true` sang `disabled: false` và gán đường dẫn chính xác là `/internal/admin/tickets`.

### 2.3. Tích hợp Chi tiết Đặt vé (Booking Detail)
- **Đường dẫn**: [BookingDetailPage.jsx](file:///C:/Doan/bus-ticket-fe/src/pages/internal/bookings/BookingDetailPage.jsx)
- **Chức năng**: Tích hợp khối "Vé đã phát hành" dạng bảng (sắp xếp `seatNumber ASC` ở client-side), hiển thị thông báo chưa thanh toán, thông báo thanh toán chưa có vé kèm nút **"Phát hành lại vé"** (idempotent Re-issue).

### 2.4. Tích hợp Chi tiết Thanh toán (Payment Detail)
- **Đường dẫn**: [PaymentDetailPage.jsx](file:///C:/Doan/bus-ticket-fe/src/pages/internal/payments/PaymentDetailPage.jsx)
- **Chức năng**: Tích hợp liên kết chéo `"Xem vé của booking"` dẫn hướng sang danh sách vé xe được lọc tự động theo `bookingId`.
