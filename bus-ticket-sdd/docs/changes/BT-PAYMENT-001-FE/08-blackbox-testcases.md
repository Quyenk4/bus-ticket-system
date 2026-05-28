# Kịch bản Kiểm thử Hộp đen (Blackbox Test Cases)
# Mã Yêu cầu: BT-PAYMENT-001-FE - Quản lý Thanh toán phía Frontend

Tài liệu này định nghĩa các kịch bản kiểm thử hộp đen chi tiết để đội ngũ kiểm thử (QA/QC) và lập trình viên chạy thủ công xác minh nghiệp vụ.

---

## Kịch bản 1: Luồng thanh toán Tiền mặt (CASH) tại Quầy thành công
- **Điều kiện đầu vào**: Đã đăng nhập tài khoản STAFF. Đã tạo một booking tại quầy ở trạng thái `PENDING_PAYMENT` (Chờ thanh toán). Sơ đồ ghế hiển thị ghế đang ở trạng thái `HOLDING` (Giữ chỗ - màu vàng).
- **Các bước thực hiện**:
  1. Truy cập trang Chi tiết Booking vừa tạo.
  2. Xác minh nút "Xác nhận thanh toán" hiển thị và có thể bấm được.
  3. Nhấp vào nút "Xác nhận thanh toán".
  4. Hộp thoại (Modal) "Xác nhận thanh toán tại quầy" mở ra.
  5. Chọn phương thức "Tiền mặt" (CASH) (được chọn mặc định).
  6. Điền nội dung ghi chú: `"Khách thanh toán tiền mặt tại quầy số 1"`.
  7. Nhấp nút "Xác nhận".
- **Kết quả mong đợi**:
  - Modal đóng lại thành công.
  - Thông báo màu xanh hiển thị: `"Xác nhận thanh toán tại quầy thành công!"`.
  - Trạng thái Booking cập nhật tức thì sang `Đã thanh toán` (`PAID` - badge màu xanh lá).
  - Sơ đồ ghế cập nhật tức thì sang màu đỏ (`BOOKED`).
  - Lịch sử thanh toán bên cột phải tự động xuất hiện bản ghi giao dịch tiền mặt với trạng thái "Thành công".

---

## Kịch bản 2: Luồng thanh toán Chuyển khoản (BANK_TRANSFER) kèm Mã giao dịch
- **Điều kiện đầu vào**: Có booking ở trạng thái `PENDING_PAYMENT`.
- **Các bước thực hiện**:
  1. Mở trang Chi tiết Booking, nhấp nút "Xác nhận thanh toán".
  2. Chọn phương thức "Chuyển khoản" (BANK_TRANSFER).
  3. Xác minh helper text gợi ý xuất hiện: `"Khuyến nghị nhập mã giao dịch khi thanh toán chuyển khoản."`.
  4. Nhập mã giao dịch đối soát: `"FT261947262"`.
  5. Nhập ghi chú: `"Khách chuyển khoản Vietcombank"`.
  6. Nhấp nút "Xác nhận".
- **Kết quả mong đợi**:
  - Thanh toán thành công, hiển thị thông báo.
  - Trạng thái đặt vé và ghế ngồi chuyển sang `PAID` và `BOOKED`.
  - Lịch sử thanh toán xuất hiện bản ghi mới, nhấp vào mã giao dịch liên kết chuyển hướng sang trang Chi tiết thanh toán.
  - Tại trang Chi tiết thanh toán, Mã tham chiếu đối soát hiển thị chính xác chuỗi `"FT261947262"`.

---

## Kịch bản 3: Chặn Double-Submit và Kiểm tra Loading state
- **Điều kiện đầu vào**: Có booking ở trạng thái `PENDING_PAYMENT`.
- **Các bước thực hiện**:
  1. Mở Modal thanh toán.
  2. Nhấp nút "Xác nhận" và lập tức nhấp liên tiếp nhiều lần.
- **Kết quả mong đợi**:
  - Ngay sau lần nhấp đầu tiên, nút bấm chuyển trạng thái vô hiệu hóa (`disabled`) và hiển thị biểu tượng Spinner xoay tròn cùng văn bản `"Đang xử lý..."`.
  - Các input field và radio button trong modal bị vô hiệu hóa tạm thời.
  - Hệ thống chỉ gửi duy nhất 1 API request lên backend, không có hiện tượng gửi trùng lặp giao dịch.

---

## Kịch bản 4: Chặn truy cập lại và ngăn trùng lặp thanh toán (PAID State Protection)
- **Điều kiện đầu vào**: Booking đã ở trạng thái `PAID` (Đã thanh toán).
- **Các bước thực hiện**:
  1. Mở màn hình Chi tiết Booking đã thanh toán.
  2. Rà soát trạng thái của nút "Xác nhận thanh toán".
  3. Thử rê chuột vào nút bấm.
  4. Thử tìm cách bấm hoặc kích hoạt sự kiện mở modal.
- **Kết quả mong đợi**:
  - Nút "Xác nhận thanh toán" bị vô hiệu hóa hoàn toàn (`disabled` với độ mờ opacity 50%).
  - Rê chuột vào nút hiển thị tooltip (thuộc tính `title` trình duyệt): `"Booking đã được thanh toán"`.
  - Không thể nhấp chuột hoặc kích hoạt modal thanh toán mở ra dưới mọi hình thức.

---

## Kịch bản 5: Xử lý lỗi Việt hóa khi Backend báo lỗi
- **Kịch bản 5.1**: Trình duyệt đang mở modal thanh toán của Booking A. Nhưng cùng lúc đó, một nhân viên ở quầy khác đã thực hiện thanh toán thành công cho Booking A này. Khi staff hiện tại bấm "Xác nhận", backend trả về mã lỗi `PAYMENT_ALREADY_SUCCESS`.
  - *Kết quả mong đợi*: Giao diện hiển thị thông báo lỗi màu đỏ nổi bật: `"Booking này đã được thanh toán trước đó."`.
- **Kịch bản 5.2**: Booking ở trạng thái `CANCELLED` hoặc `EXPIRED`. Staff mở trang chi tiết và bằng cách nào đó gửi request thanh toán, backend trả về `BOOKING_NOT_PAYABLE`.
  - *Kết quả mong đợi*: Giao diện hiển thị thông báo lỗi màu đỏ nổi bật: `"Booking hiện không thể thanh toán."`.
