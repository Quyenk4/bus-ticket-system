# Tài liệu Yêu cầu Chức năng (Functional Requirements Specification)
# Mã Yêu cầu: BT-PAYMENT-001-FE - Quản lý Thanh toán phía Frontend

Tài liệu này đặc tả các yêu cầu nghiệp vụ và kỹ thuật cho phân hệ quản lý thanh toán tại quầy và lịch sử giao dịch thanh toán trên giao diện người dùng nội bộ (Internal Admin Portal) thuộc dự án Hệ thống bán vé xe khách.

---

## 1. Mục tiêu (Objective)
Cung cấp cho nhân viên (STAFF) và quản trị viên (ADMIN) công cụ để:
1. Xem lịch sử tất cả các giao dịch thanh toán trong hệ thống.
2. Tra cứu, tìm kiếm, lọc các giao dịch theo nhiều tiêu chí.
3. Xem chi tiết từng giao dịch thanh toán cùng với thông tin booking và chuyến xe liên quan.
4. Thực hiện xác nhận thanh toán bằng Tiền mặt (CASH) hoặc Chuyển khoản (BANK_TRANSFER) trực tiếp tại quầy cho các booking đang ở trạng thái `PENDING_PAYMENT` (Chờ thanh toán).
5. Xem trực quan lịch sử thanh toán của từng booking ngay trên màn hình chi tiết đặt vé.

---

## 2. Phạm vi (Scope)

### Trong phạm vi thực hiện (In-Scope):
- **Trang danh sách thanh toán** tại `/internal/admin/payments`.
- **Trang chi tiết thanh toán** tại `/internal/admin/payments/:id`.
- **Tích hợp nút và modal "Xác nhận thanh toán tại quầy"** trong trang chi tiết booking `/internal/admin/bookings/:id`.
- **Hiển thị lịch sử giao dịch của booking** tại trang chi tiết booking.
- **Tích hợp sidebar** hiển thị menu "Quản lý thanh toán" có phân quyền truy cập.
- **Ràng buộc phân quyền (RBAC)**: Chỉ cho phép `ADMIN` và `STAFF` truy cập, cấm `DRIVER` và `CUSTOMER`.

### Ngoài phạm vi thực hiện (Out-of-Scope):
- Giao diện thanh toán cho khách hàng trực tuyến (Customer Web Payment).
- Xử lý các trang phản hồi hoặc callback trực tiếp từ cổng VNPay (VNPay callback UI).
- Tạo và xuất vé điện tử PDF, mã QR vé xe.
- Nghiệp vụ hoàn tiền (Refund), hủy giao dịch thanh toán hoặc báo cáo kế toán nâng cao.

---

## 3. Các yêu cầu chức năng chi tiết (Functional Requirements)

### 3.1. Danh sách thanh toán (Payment List)
- Hiển thị bảng chứa lịch sử thanh toán với các cột:
  - Mã thanh toán
  - Mã booking
  - Khách hàng (Tên + Số điện thoại)
  - Số tiền (Định dạng VND, ví dụ: `350.000đ`)
  - Phương thức thanh toán (Tiền mặt, Chuyển khoản, VNPay)
  - Nhà cung cấp (Tại quầy, VNPay)
  - Trạng thái (Chờ xử lý, Thành công, Thất bại, Đã hủy)
  - Thời gian thanh toán
  - Thao tác (Nút xem chi tiết)
- Hỗ trợ bộ lọc tìm kiếm (Applied-Filter pattern) gồm:
  - Từ khóa (`keyword`)
  - Mã booking (`bookingId`)
  - Phương thức (`method`)
  - Nhà cung cấp (`provider`)
  - Trạng thái (`status`)
  - Thời gian tạo giao dịch (Từ ngày - Đến ngày)
- Phân trang (Pagination) đồng bộ với Backend. Sắp xếp mặc định: Mới nhất lên đầu.

### 3.2. Chi tiết thanh toán (Payment Detail)
- Hiển thị đầy đủ thông tin giao dịch chia thành 3 phần:
  - **Thông tin thanh toán**: Mã giao dịch, số tiền, phương thức, nhà cung cấp, trạng thái, mã tham chiếu đối soát, ghi chú giao dịch, ngày tạo, ngày cập nhật.
  - **Thông tin đặt vé (Booking)**: Mã đặt vé (có link liên kết sang trang chi tiết booking), trạng thái đặt vé, loại đặt vé, tên khách hàng, số điện thoại.
  - **Thông tin chuyến xe**: Mã chuyến, tuyến đường, ngày đi.
- Hiển thị hộp thông báo trạng thái nổi bật (Card Banner) ở đầu trang: Màu xanh lá cho `SUCCESS`, màu đỏ/cảnh báo cho `FAILED`/`CANCELLED`, màu vàng cho `PENDING`.

### 3.3. Xác nhận thanh toán tại quầy (Counter Payment Confirmation Modal)
- Nút "Xác nhận thanh toán" chỉ khả dụng khi trạng thái booking là `PENDING_PAYMENT`. Nếu là `PAID`, nút sẽ bị vô hiệu hóa với tooltip `"Booking đã được thanh toán"`.
- Click vào nút mở modal "Xác nhận thanh toán tại quầy" gồm các trường thông tin:
  - Phương thức thanh toán: Cho chọn `CASH` hoặc `BANK_TRANSFER`.
  - Số tiền: Read-only hiển thị tổng tiền cần thanh toán của booking.
  - Mã giao dịch đối soát: Không bắt buộc. Nếu chọn `BANK_TRANSFER` sẽ hiển thị dòng gợi ý: `"Khuyến nghị nhập mã giao dịch khi thanh toán chuyển khoản."`
  - Ghi chú: Nhập nội dung tùy ý.
- Khi xác nhận thành công:
  - Đóng modal, hiển thị thông báo thành công.
  - Tải lại thông tin chi tiết booking ngay lập tức (booking status chuyển sang `PAID`, ghế chuyển sang `BOOKED`).
  - Tải lại lịch sử thanh toán của booking.
- Khi xảy ra lỗi: Hiển thị thông báo thân thiện. Đặc biệt:
  - Lỗi `PAYMENT_ALREADY_SUCCESS` &rarr; `"Booking này đã được thanh toán trước đó."`
  - Lỗi `BOOKING_NOT_PAYABLE` &rarr; `"Booking hiện không thể thanh toán."`
- Ngăn chặn spam: Vô hiệu hóa nút và các trường trong lúc đang gửi yêu cầu API (Double Submit Protection).

### 3.4. Lịch sử thanh toán của Booking (Booking Payments History)
- Hiển thị danh sách các giao dịch thanh toán liên quan đến booking ở cột bên phải.
- Sắp xếp: Giao dịch mới nhất lên đầu (`paidAt DESC` hoặc fallback `createdAt DESC`).
- Nếu chưa có giao dịch nào: Hiển thị `"Chưa có giao dịch thanh toán"`.
