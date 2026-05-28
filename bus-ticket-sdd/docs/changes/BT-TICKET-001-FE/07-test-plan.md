# Kế hoạch Kiểm thử (Test Plan)
# Mã Yêu cầu: BT-TICKET-001-FE - Quản lý Vé Xe phía Frontend

Tài liệu này trình bày chiến lược kiểm thử, thiết lập môi trường, danh mục các kịch bản kiểm thử tích hợp và phương pháp đối soát dữ liệu cho phân hệ Quản lý Vé Xe điện tử trên giao diện cổng thông tin nội bộ.

---

## 1. Mục tiêu Kiểm thử (Testing Objectives)

Mục tiêu cốt lõi của hoạt động kiểm thử nhằm đảm bảo:
1. **Tính chính xác của dữ liệu hiển thị**: Toàn bộ thông tin từ Backend (thông tin vé, chuyến xe, tài xế, ghế, booking) được kết xuất chính xác, không bị lệch hoặc mất dữ liệu.
2. **Sự đồng nhất của giao diện (UI/UX)**: Đảm bảo giao diện đồng bộ về màu sắc badge trạng thái, phông chữ monospace cho QR code và các hiệu ứng tải (Skeleton Loading).
3. **Tính an toàn của các tác vụ nghiệp vụ**: Ngăn ngừa double submit khi soát vé/hủy vé và chống phát hành trùng lặp vé (idempotency) khi sử dụng nút phát hành lại.
4. **Độ tin cậy của tính năng in vé**: CSS `@media print` hoạt động hoàn hảo trên các trình duyệt phổ biến (Google Chrome, Microsoft Edge, Mozilla Firefox), ẩn chính xác các vùng không được phép in và hiển thị thẻ vé in sắc nét.

---

## 2. Phạm vi Kiểm thử (Testing Scope)

### 2.1. Thành phần được kiểm thử (In Scope)
- Tính năng tra cứu danh sách vé xe kèm bộ lọc tìm kiếm (Applied-Filters) đa trường.
- Tính năng phân trang đồng bộ của bảng vé xe điện tử.
- Các nút tương tác nghiệp vụ: "Check-in", "Hủy vé" trên trang chi tiết vé xe `/internal/admin/tickets/:id`.
- Nút tương tác in vé vật lý, kiểm tra bố cục và định dạng in ấn thực tế.
- Khối "Vé đã phát hành" trong trang chi tiết đặt vé `/internal/admin/bookings/:id` (bao gồm sắp xếp theo ghế tăng dần `seatNumber ASC`).
- Nút bấm phát hành lại vé "Phát hành lại vé" trong kịch bản booking thanh toán thành công nhưng chưa có vé xe đi kèm.
- Đường dẫn liên kết chéo "Xem vé của booking" từ trang chi tiết thanh toán `/internal/admin/payments/:id`.

### 2.2. Thành phần không kiểm thử (Out of Scope)
- Khả năng tương thích trên các thiết bị di động màn hình siêu nhỏ (do phân hệ Admin Portal chỉ thiết kế chuyên dụng cho máy tính để bàn và máy tính bảng tại quầy vé).
- Việc quét giải mã QR bằng camera thực tế (nằm ngoài phạm vi của ứng dụng web frontend quản trị).
- Các luồng xử lý tự động hoàn trả giao dịch tài chính khi hủy vé.

---

## 3. Thiết lập Môi trường Kiểm thử (Test Environment)

### 3.1. Thiết lập phía Client
- **Hệ điều hành**: Windows 10/11.
- **Trình duyệt**: Google Chrome (Phiên bản mới nhất - Môi trường kiểm thử chính), Microsoft Edge.
- **Độ phân giải màn hình đề nghị**: `1280x720` trở lên để đảm bảo hiển thị tối ưu bảng dữ liệu lớn.

### 3.2. Thiết lập phía API & Database
- Khởi chạy Backend tại cổng `http://localhost:8080` (hoặc môi trường Staging/Dev chung).
- Cơ sở dữ liệu mẫu được nạp sẵn các thực thể: Bến xe, Tuyến đường, Chuyến xe ở trạng thái `BOARDING`/`RUNNING`/`SCHEDULED`, Tài xế hoạt động và các tài khoản nhân viên nội bộ (`ADMIN`, `STAFF`).

---

## 4. Các Loại Hình Kiểm Thử Áp Dụng (Testing Types)

1. **Kiểm thử Giao diện (UI Testing)**: Kiểm tra khả năng hiển thị Responsive, các hiệu ứng hover, skeleton loading, các thông báo toast và bảng màu sắc badge trạng thái.
2. **Kiểm thử Luồng Nghiệp vụ Hộp Đen (Blackbox Functional Testing)**: Đóng vai trò kiểm soát viên để thực thi kiểm thử các ca soát vé, hủy vé và phát hành lại vé dưới các điều kiện ràng buộc.
3. **Kiểm thử Tích hợp Phân hệ (Integration Testing)**: Kiểm thử sự trôi chảy của thông tin khi di chuyển giữa Booking -> Payment -> Ticket -> Print View.
4. **Kiểm thử In ấn thực tế (Print Layout Verification)**: Sử dụng trình xem trước bản in (Print Preview) của trình duyệt Chrome/Edge để thẩm định tính thẩm mỹ của thẻ vé.
