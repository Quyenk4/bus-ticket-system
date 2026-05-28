# Danh sách Nhiệm vụ Triển khai (Implementation Task List)
# Mã Yêu cầu: BT-TICKET-001-FE - Quản lý Vé Xe phía Frontend

Tài liệu này theo dõi tiến độ chi tiết của từng hạng mục công việc trong quá trình thiết lập, lập trình, tích hợp và kiểm thử phân hệ Quản lý Vé Xe điện tử.

---

## 1. Chuẩn bị & Cấu hình Hệ thống (Setup & Configurations)
- [x] **Nhiệm vụ 1.1**: Khảo sát và đối soát các đầu API Backend của Ticket Module.
- [x] **Nhiệm vụ 1.2**: Khai báo và định cấu hình API Client trong `src/api/ticketApi.js` đầy đủ 7 endpoint cốt lõi.
- [x] **Nhiệm vụ 1.3**: Kích hoạt liên kết trang trong thanh menu hông `InternalSidebar.jsx` (đặt `disabled: false` và cập nhật icon/đường dẫn).
- [x] **Nhiệm vụ 1.4**: Đăng ký các tuyến đường bảo mật (`/internal/admin/tickets` và `/internal/admin/tickets/:id`) trong `src/App.jsx` với quyền `ADMIN` và `STAFF`.

---

## 2. Phát triển Giao diện Danh sách Vé (Ticket List Development)
- [x] **Nhiệm vụ 2.1**: Thiết kế bố cục trang `TicketListPage.jsx` sử dụng phông chữ Outfit/Inter hiện đại, cấu trúc bảng chuyên nghiệp.
- [x] **Nhiệm vụ 2.2**: Lập trình tính năng lọc dữ liệu theo thời gian thực (Applied-Filters) gồm tìm kiếm từ khóa đa trường, mã booking, số điện thoại khách hàng, khoảng ngày khởi hành.
- [x] **Nhiệm vụ 2.3**: Xây dựng logic phân trang (Pagination) offset đồng bộ nhịp nhàng với API Backend.
- [x] **Nhiệm vụ 2.4**: Đồng bộ bộ nhãn trạng thái vé (`ISSUED`, `CHECKED_IN`, `CANCELLED`) bằng các màu sắc chuẩn hóa (`bg-blue-100 text-blue-800`, `bg-green-100 text-green-800`, `bg-gray-100 text-gray-700`).
- [x] **Nhiệm vụ 2.5**: Tích hợp màn hình tải giả lập (Skeleton Loading) khi gọi API lấy danh sách.
- [x] **Nhiệm vụ 2.6**: Cài đặt trạng thái hiển thị rỗng thân thiện `"Chưa có vé nào"` khi không tìm thấy kết quả.

---

## 3. Phát triển Giao diện Chi tiết & In ấn (Detail & Printing Development)
- [x] **Nhiệm vụ 3.1**: Xây dựng cấu trúc 2 cột trực quan trong `TicketDetailPage.jsx` hiển thị đầy đủ thông tin vé, hành khách, chuyến xe và booking.
- [x] **Nhiệm vụ 3.2**: Hiển thị chuỗi mã QR Payload (`qrCode`) định dạng phông chữ monospace cỡ nhỏ, hộp nền xám nhạt, tự động bẻ dòng chống tràn khung (`font-mono text-xs bg-gray-100 rounded-md p-2 break-all`).
- [x] **Nhiệm vụ 3.3**: Lập trình nút nghiệp vụ Check-in và Hủy vé với các cơ chế phòng vệ chặn spam Double Submit (dùng cờ `actionLoading` khóa nút tức thì).
- [x] **Nhiệm vụ 3.4**: Thiết kế thẻ in vé vật lý chân thực (`QUYỀN CHUYÊN BUS`, `"VÉ XE ĐIỆN TỬ"`, số ghế in cực lớn, giờ chạy in đậm, các đường nét đứt xé vé).
- [x] **Nhiệm vụ 3.5**: Viết quy tắc CSS `@media print` ẩn sạch các thành phần hành chính xung quanh khi thực hiện in qua hộp thoại in trình duyệt.

---

## 4. Tích hợp và Liên kết Liên phân hệ (Cross-Module Integrations)
- [x] **Nhiệm vụ 4.1**: Cấu hình trang chi tiết đặt vé `BookingDetailPage.jsx` tự động truy vấn danh sách vé liên đới.
- [x] **Nhiệm vụ 4.2**: Lập trình sắp xếp danh sách vé của Booking theo số ghế tăng dần (`seatNumber ASC`) ở client-side để hiển thị khoa học.
- [x] **Nhiệm vụ 4.3**: Thiết kế nút bấm idempotent `"Phát hành lại vé"` nổi bật và hiển thị cảnh báo thân thiện `"Booking đã thanh toán nhưng chưa có vé được phát hành."` khi xảy ra tình huống thiếu vé. Khống chế chỉ hiển thị nút này khi `booking.status === 'PAID'` và `tickets.length === 0`.
- [x] **Nhiệm vụ 4.4**: Bổ sung liên kết chéo `"Xem vé của booking"` từ trang chi tiết thanh toán `PaymentDetailPage.jsx` dẫn hướng tự động qua bộ lọc danh sách vé.

---

## 5. Đánh giá chất lượng & Nghiệm thu (Verification & Build Checks)
- [x] **Nhiệm vụ 5.1**: Chạy lệnh kiểm tra cú pháp và build sản phẩm `npm run build` trên local trình duyệt của nhà phát triển (kết quả: build thành công không có cảnh báo/lỗi cú pháp).
- [x] **Nhiệm vụ 5.2**: Thực hiện rà soát chéo các yêu cầu nghiệp vụ và hoàn thành 100% tài liệu thay đổi hệ thống (SDD Changes).
