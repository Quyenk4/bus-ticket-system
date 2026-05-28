# Kế hoạch Triển khai Frontend (Frontend Deployment & Implementation Plan)
# Mã Yêu cầu: BT-TICKET-001-FE - Quản lý Vé Xe phía Frontend

Tài liệu này vạch ra kế hoạch triển khai, các bước tích hợp mã nguồn, các điểm phân phối tài nguyên và quản lý dependencies cho phân hệ Quản lý Vé Xe điện tử trên môi trường Phát triển (Development) và Sản xuất (Production).

---

## 1. Yêu cầu Môi trường & Dependencies

### 1.1. Các Thư viện & Dependencies cần thiết
Phân hệ Quản lý Vé Xe điện tử được thiết kế tinh gọn để tận dụng tối đa hệ thống thư viện lõi sẵn có trong dự án `bus-ticket-fe`, nhằm đảm bảo tốc độ tải trang nhanh và kích thước bundle tối ưu nhất:
- **React 18.x** & **Vite**: Môi trường runtime và công cụ build chính.
- **React Router DOM v6.x**: Quản lý định tuyến trang.
- **Axios**: Thư viện HTTP Client (sử dụng thông qua `axiosClient` cấu hình sẵn kèm Interceptors tự động đính kèm Token xác thực Bearer).
- **Lucide React**: Bộ icon SVG phong phú và hiện đại (sử dụng các icon: `Ticket`, `CheckCircle`, `XCircle`, `Printer`, `QrCode`, `ArrowLeft`, `AlertCircle`, `Eye`, v.v.).
- **TailwindCSS**: CSS Utility Framework để thiết kế giao diện nhanh chóng, phản hồi tốt (Responsive) và hỗ trợ in ấn.

> [!IMPORTANT]
> **Không cài đặt thêm thư viện sinh mã QR ngoài**: Để tối ưu hiệu năng và giữ phân hệ hoạt động như một hệ thống Admin/STAFF đối soát thô, hệ thống sử dụng khung giả lập SVG thông minh hiển thị mã QR điện tử ở Client. Việc quét thực tế sẽ do Driver/STAFF thực hiện trên thiết bị di động bằng cách giải mã chuỗi `qrCode` thô được cung cấp trực tiếp.

---

## 2. Các Bước Tích hợp & Cấu hình Mã nguồn

Quy trình tích hợp mã nguồn được thực hiện tuần tự qua 5 bước nghiêm ngặt:

### Bước 1: Khởi tạo Lớp Giao tiếp API (API Service)
- Tạo tệp tin `src/api/ticketApi.js` để đóng gói toàn bộ các hàm gọi API đến Backend.
- Đảm bảo các hàm sử dụng đúng định dạng dữ liệu, xử lý an toàn các tham số tìm kiếm và gửi các yêu cầu HTTP Method chuẩn (`GET`, `POST`, `PATCH`).

### Bước 2: Xây dựng Giao diện Trang Danh sách & Chi tiết
- Phát triển thành phần `TicketListPage.jsx` tại thư mục `src/pages/internal/tickets/`. Tích hợp bộ lọc đa trường và phân trang offset đồng bộ với Backend.
- Phát triển thành phần `TicketDetailPage.jsx` tại cùng thư mục. Tích hợp khung CSS `@media print` và cấu trúc thẻ in vé vật lý chân thực.

### Bước 3: Đăng ký Định tuyến & Cập nhật Sidebar
- Import hai trang mới vào `src/App.jsx`.
- Khai báo các Route con bên trong phân khu bảo mật `/internal/*` dành cho nhân viên nội bộ. Đảm bảo bọc các Route này bằng thành phần `ProtectedRoute` với quyền `allowedRoles={['ADMIN', 'STAFF']}` để ngăn chặn truy cập trái phép.
- Mở khóa liên kết "Quản lý vé" trong thanh Sidebar `InternalSidebar.jsx` bằng cách đổi thuộc tính `disabled` sang `false` và cấu hình `path: '/internal/admin/tickets'`.

### Bước 4: Tích hợp và Liên kết Chéo giữa các Phân hệ
- **Tích hợp Booking**: Cập nhật `BookingDetailPage.jsx` để gọi thêm API lấy danh sách vé tương ứng với Booking ID. Thiết kế khối hiển thị trực quan, sắp xếp danh sách theo số ghế tăng dần (`seatNumber ASC`) và cài đặt nút idempotent `"Phát hành lại vé"`.
- **Tích hợp Payment**: Cập nhật `PaymentDetailPage.jsx` bổ sung nút liên kết chéo `"Xem vé của booking"`, tự động truyền `bookingId` sang thanh URL query của trang quản lý vé.

### Bước 5: Biên dịch & Kiểm tra Tương thích (Build Verification)
- Chạy lệnh biên dịch sản phẩm: `npm run build` để kiểm tra lỗi cú pháp, tính đúng đắn của kiểu dữ liệu và tối ưu hóa tài nguyên đầu ra.

---

## 3. Chiến lược Rollback & Kiểm soát Rủi ro

Trong trường hợp phát hiện lỗi nghiêm trọng sau khi triển khai hoặc nâng cấp phiên bản phân hệ:
1. **Sao lưu cấu hình định tuyến**: Lưu trữ trạng thái Route trước khi tích hợp ticket. Nếu xảy ra lỗi crash trắng màn hình, khôi phục ngay tệp tin `src/App.jsx` về trạng thái ban đầu để cô lập phân hệ Ticket mà không ảnh hưởng đến các phân hệ khác (Auth, Station, Booking, Payment).
2. **Quản lý phiên bản API**: Nếu API Backend gặp sự cố phản hồi `400 Bad Request` hoặc `500 Internal Error` khi soát vé/hủy vé, giao diện Frontend sẽ tự động bắt ngoại lệ từ `axiosClient` và hiển thị thông báo thân thiện lên màn hình thay vì làm đứng ứng dụng (crash).
