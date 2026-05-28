# Kế hoạch Triển khai Kỹ thuật (Technical Implementation Plan)
# Mã Yêu cầu: BT-PAYMENT-001-FE - Quản lý Thanh toán phía Frontend

Tài liệu này vạch ra kế hoạch từng bước để phát triển, tích hợp và triển khai phân hệ quản lý thanh toán trên giao diện người dùng nội bộ (Internal Admin Portal) thuộc hệ thống bán vé xe khách.

---

## 1. Các thành phần cần triển khai (Component Layout)

Sự thay đổi tập trung hoàn toàn vào dự án `bus-ticket-fe`, bao gồm:
1. **API Integration**: Cấu hình kết nối HTTP REST API thông qua `src/api/paymentApi.js` liên kết với backend.
2. **Sidebar Navigation**: Thêm mục menu "Quản lý thanh toán" trong `src/components/internal/InternalSidebar.jsx`.
3. **Route Registration**: Cấu hình đường dẫn bảo mật trong `src/App.jsx`.
4. **Pages**:
   - `PaymentListPage.jsx` tại `src/pages/internal/payments/`.
   - `PaymentDetailPage.jsx` tại `src/pages/internal/payments/`.
5. **Booking Details Integration**:
   - Cập nhật nút bấm, tooltip và tích hợp Modal xác nhận thanh toán tại quầy trong `src/pages/internal/bookings/BookingDetailPage.jsx`.
   - Cấu hình panel hiển thị lịch sử giao dịch liên quan bên cột phải của booking detail.
6. **Utility Formatting**: Tinh chỉnh bộ định dạng tiền tệ `src/utils/formatters.js` để trả về đúng cấu trúc `350.000đ`.

---

## 2. Kế hoạch triển khai chi tiết (Step-by-Step Plan)

### Bước 1: Xây dựng cổng tích hợp API (`paymentApi.js`)
- Phát triển các hàm `getAllPayments`, `getPaymentById`, `getPaymentsByBooking`, và `confirmCounterPayment`.
- Đảm bảo tất cả các hàm này sử dụng `axiosClient` đã được cấu hình cơ chế tự động đính kèm JWT Token và xử lý lỗi đồng bộ.

### Bước 2: Tích hợp menu và phân quyền trên Sidebar
- Thêm đường dẫn `/internal/admin/payments` vào component `InternalSidebar.jsx`.
- Sử dụng icon `CreditCard` để đại diện cho quản lý thanh toán.
- Đảm bảo menu này chỉ hiển thị khi vai trò (role) của người dùng hiện tại là `ADMIN` hoặc `STAFF`.

### Bước 3: Cấu hình Routes trong App.jsx
- Đăng ký hai routes mới:
  - `/internal/admin/payments` -> `PaymentListPage`
  - `/internal/admin/payments/:id` -> `PaymentDetailPage`
- Bọc các routes này trong Route bảo vệ `ProtectedRoute` yêu cầu quyền `['ADMIN', 'STAFF']`.

### Bước 4: Phát triển Màn hình danh sách thanh toán (`PaymentListPage.jsx`)
- Thiết lập trạng thái quản lý các trường tìm kiếm và lọc (`filters` và `searchInput`).
- Sử dụng hook `useEffect` kích hoạt việc fetch dữ liệu từ API khi `filters` hoặc `page` thay đổi.
- Hiển thị bảng dữ liệu giao dịch với đầy đủ các cột nghiệp vụ.
- Thiết kế giao diện Skeleton Loading đẹp mắt để tối ưu trải nghiệm khi chờ phản hồi mạng.
- Xây dựng thanh phân trang (Pagination) hoạt động ăn khớp với cấu hình phân trang từ Spring Boot API (0-indexed sang 1-indexed ở FE).

### Bước 5: Phát triển Màn hình chi tiết thanh toán (`PaymentDetailPage.jsx`)
- Lấy tham số `id` giao dịch từ URL qua `useParams()`.
- Gọi API `getPaymentById(id)` để nạp chi tiết giao dịch.
- Tạo card banner thông báo trạng thái ở đầu trang tùy biến theo giá trị `SUCCESS` (màu xanh lá), `FAILED/CANCELLED` (màu đỏ) và `PENDING` (màu vàng).
- Hiển thị thông tin chia khối khoa học: Giao dịch thanh toán, Booking liên quan và Chuyến xe đi kèm.

### Bước 6: Tích hợp Modal Xác nhận thanh toán tại quầy (`BookingDetailPage.jsx`)
- Ràng buộc nút bấm: Vô hiệu hóa nút và hiện tooltip `"Booking đã được thanh toán"` khi trạng thái đặt vé là `PAID`. Hộp thoại thanh toán sẽ bị chặn không thể mở bằng bất kỳ cách nào.
- Xây dựng Modal form chứa:
  - Loại phương thức: CASH / BANK_TRANSFER.
  - Số tiền (read-only định dạng VND chuẩn).
  - Khuyến nghị nhập mã giao dịch đối soát kèm helper text khi phương thức được chọn là `BANK_TRANSFER`.
- Xây dựng cơ chế chống double-submit: Vô hiệu hóa nút xác nhận khi `submitLoading === true`.
- Tích hợp xử lý lỗi thân thiện dựa trên exception trả về từ backend (`PAYMENT_ALREADY_SUCCESS`, `BOOKING_NOT_PAYABLE`).
- Sau khi thanh toán thành công, thực hiện chạy chuỗi promise reload: `await fetchBooking()` và `await fetchPayments()` để đồng bộ trạng thái badge booking và danh sách ghế đặt (`BOOKED`) ngay lập tức mà không cần reload trang.

### Bước 7: Cập nhật Lịch sử thanh toán tại Booking Detail
- Tạo panel hiển thị lịch sử các giao dịch bên phải màn hình chi tiết booking.
- Thực hiện hàm sắp xếp trực quan theo thứ tự: Giao dịch mới nhất lên đầu, áp dụng `paidAt DESC` và fallback `createdAt DESC`.

---

## 3. Quản lý rủi ro và các kịch bản kiểm tra (Risk Mitigation)

- **Tránh Mất Đồng Bộ Trạng Thái**: Việc cập nhật dữ liệu của booking và ghế ngồi phải được thực hiện đồng bộ ngay sau khi Modal báo thành công. Việc gọi đồng thời `fetchBooking()` và `fetchPayments()` giải quyết triệt để rủi ro này.
- **Tránh Lỗi Múi Giờ Khi Lọc**: Khi staff chọn ngày lọc (ví dụ `2026-05-23`), hệ thống tự động append giờ cụ thể `${date}T00:00:00` và `${date}T23:59:59` trước khi gửi lên API để tránh việc lệch giờ múi múi GMT/UTC giữa client và database SQL Server.
- **Bảo mật API**: Đảm bảo toàn bộ các API call trong `paymentApi` đều đi qua `axiosClient` để đảm bảo có token đầy đủ.
