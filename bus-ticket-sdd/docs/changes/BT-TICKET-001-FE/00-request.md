# Tài liệu Yêu cầu Chức năng (Functional Requirements Specification)
# Mã Yêu cầu: BT-TICKET-001-FE - Quản lý Vé Xe phía Frontend

Tài liệu này đặc tả các yêu cầu nghiệp vụ và giao diện người dùng cho phân hệ Quản lý Vé Xe điện tử (Ticket) trên cổng thông tin nội bộ (Internal Admin Portal) thuộc dự án Hệ thống bán vé xe khách.

---

## 1. Mục tiêu (Objective)
Cung cấp cho Nhân viên (STAFF) và Quản trị viên (ADMIN) bộ công cụ trực quan để:
1. Xem danh sách tất cả các vé xe điện tử được sinh tự động sau khi Booking được thanh toán thành công.
2. Tra cứu chéo, tìm kiếm từ khóa nâng cao đa trường và lọc vé theo nhiều tiêu chí nghiệp vụ.
3. Xem chi tiết từng vé xe điện tử bao gồm: thông tin vé, thông tin hành khách & ghế, thông tin booking, thông tin chuyến xe.
4. Thực hiện soát vé (Check-in) và Hủy vé trực tiếp trên giao diện với các ràng buộc nghiệp vụ chặt chẽ.
5. In vé xe điện tử dưới dạng thẻ vật lý chuẩn thông qua hộp thoại in của trình duyệt.
6. Quản lý trạng thái vé chéo trong màn hình chi tiết Đặt vé và tự động xử lý phát hành lại vé (idempotent Re-issue).

---

## 2. Phạm vi (Scope)

### Trong phạm vi thực hiện (In-Scope):
- **Trang danh sách vé xe** tại đường dẫn `/internal/admin/tickets`.
- **Trang chi tiết vé xe** tại đường dẫn `/internal/admin/tickets/:id`.
- **Tích hợp phần [Vé đã phát hành]** trong màn hình chi tiết Đặt vé `/internal/admin/bookings/:id` hỗ trợ bảng danh sách, sắp xếp `seatNumber ASC` và nút phát hành lại.
- **Tích hợp liên kết chéo** `"Xem vé của booking"` từ chi tiết giao dịch thanh toán `/internal/admin/payments/:id`.
- **Thiết kế mẫu in vé thực tế** và CSS `@media print` ẩn các thành phần hành chính khi in ấn.
- **Hiển thị và vẽ mã QR thực tế** bằng thư viện `react-qr-code` trên giao diện chi tiết vé xe và bản in.
- **Hiển thị chuỗi QR Code Payload** nguyên bản dưới dạng monospace và khung xám.
- **Kiểm soát tải dữ liệu (Loading states)**, Skeleton loading và ngăn chặn spam Double Submit.

### Ngoài phạm vi thực hiện (Out-of-Scope):
- Giao diện tra cứu lịch sử vé cho Khách hàng trực tuyến (Customer Web Portal).
- Ứng dụng quét mã QR trên thiết bị di động của Tài xế (Driver Mobile App).
- Tích hợp thư viện `qrcode.react` (chỉ sử dụng `react-qr-code`).
- Tải file PDF trực tiếp về máy tính.
- Tự động hoàn tiền hoặc giải phóng ghế khi hủy vé.

---

## 3. Ràng buộc Nghiệp vụ & Giao diện (Business & UI Rules)

### 3.1. Các Trạng thái Vé (Ticket Status)
- `ISSUED` (Đã phát hành): Vé mới sinh sau khi thanh toán thành công. Badge: màu xanh dương (`bg-blue-100 text-blue-800`).
- `CHECKED_IN` (Đã check-in): Khách đã soát vé và lên xe. Badge: màu xanh lá (`bg-green-100 text-green-800`).
- `CANCELLED` (Đã hủy): Vé đã bị hủy. Badge: màu xám (`bg-gray-100 text-gray-700`).

### 3.2. Nghiệp vụ Soát vé (Check-in Action)
- Chỉ khả dụng khi vé ở trạng thái `ISSUED` và chuyến xe có trạng thái `BOARDING` hoặc `RUNNING` (đồng thời thời gian hiện tại không được sớm hơn giờ chạy quá 120 phút).
- Khi soát vé thành công, cập nhật trạng thái hiển thị, hiển thị thông báo toast và khóa nút Check-in tức thì để chống Double Submit.

### 3.3. Nghiệp vụ Hủy vé (Cancel Action)
- Chỉ khả dụng khi vé ở trạng thái `ISSUED`.
- Khi hủy thành công, hiển thị toast thành công, khóa tất cả các nút hành động (Check-in và Hủy), hiển thị cảnh báo nghiệp vụ không tự động hoàn tiền.
