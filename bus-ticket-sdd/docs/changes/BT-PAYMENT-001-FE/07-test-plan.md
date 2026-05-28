# Kế hoạch Kiểm thử Tính năng (Test Plan)
# Mã Yêu cầu: BT-PAYMENT-001-FE - Quản lý Thanh toán phía Frontend

Tài liệu này xác định chiến lược, phạm vi và phương pháp kiểm thử để đảm bảo tính năng quản lý thanh toán phía frontend hoạt động ổn định và tích hợp mượt mà với backend.

---

## 1. Mục tiêu kiểm thử (Test Objectives)
1. Đảm bảo toàn bộ luồng tạo và thanh toán booking tại quầy hoạt động trơn tru.
2. Kiểm tra tính chính xác của các định dạng hiển thị số tiền, ngày giờ, và các huy hiệu trạng thái (status badge).
3. Đảm bảo các cơ chế an toàn như chống double-submit, tooltip chặn click trùng lặp hoạt động ổn định.
4. Xác minh cơ chế tự động đồng bộ hóa giao diện sau khi thanh toán thành công.
5. Kiểm tra khả năng xử lý và hiển thị lỗi thân thiện từ API backend.

---

## 2. Phạm vi kiểm thử (Scope of Testing)

### Kiểm thử Giao diện (UI Testing)
- Kiểm tra tính đáp ứng (responsiveness) của bảng danh sách thanh toán và trang chi tiết trên màn hình Desktop và Tablet.
- Đảm bảo các màu sắc của status badge (Success, Pending, Failed, Cancelled) hiển thị đồng bộ và đúng CSS yêu cầu.
- Xác minh giao diện skeleton loading hiển thị đúng vị trí khi đang gọi API.

### Kiểm thử Nghiệp vụ (Functional & Business Flow Testing)
- **Luồng Bán vé & Thanh toán Tiền mặt (CASH)**: Tạo booking -> PENDING_PAYMENT -> Modal thanh toán -> CASH -> SUCCESS -> Booking chuyển PAID, ghế chuyển BOOKED.
- **Luồng Bán vé & Thanh toán Chuyển khoản (BANK_TRANSFER)**: Tương tự tiền mặt nhưng kiểm tra helper text khuyến khích nhập mã giao dịch và lưu trữ đúng mã giao dịch đó.
- **Luồng Sắp xếp Lịch sử**: Đảm bảo các giao dịch hiển thị đúng thứ tự mới nhất lên đầu (`paidAt DESC` -> `createdAt DESC`).
- **Luồng Lọc Tìm Kiếm**: Thử nghiệm tìm kiếm bằng mã giao dịch, mã booking, tên khách hàng và lọc theo trạng thái/khoảng ngày.

### Kiểm thử Bảo mật & Phân quyền (Security & Access Control)
- Staff và Admin truy cập bình thường.
- Khách hàng (Customer) và Tài xế (Driver) truy cập sẽ bị từ chối và chuyển hướng hoặc báo lỗi.

---

## 3. Môi trường & Điều kiện kiểm thử (Test Environment)
- **Frontend**: Chạy cục bộ thông qua môi trường phát triển Vite (`npm run dev` tại cổng `http://localhost:5173` hoặc cổng cấu hình).
- **Backend**: Chạy dịch vụ Spring Boot kết nối database SQL Server cục bộ.
- **Database**: Bộ dữ liệu mẫu đầy đủ các thực thể (Station, Route, Bus, Trip, Fare, Booking) để đảm bảo thông tin liên kết hiển thị toàn vẹn.
- **Trình duyệt**: Google Chrome, Microsoft Edge phiên bản mới nhất.
