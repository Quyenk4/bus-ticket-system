# Tài liệu Đặc tả Thiết kế (Technical Specification)
# Mã Yêu cầu: BT-PAYMENT-001-FE - Quản lý Thanh toán phía Frontend

Tài liệu này đặc tả chi tiết giao diện màn hình, cấu trúc routing, trạng thái hoạt động, quy tắc xác thực biểu mẫu và phân quyền người dùng trong phân hệ Quản lý Thanh toán.

---

## 1. Bản đồ Routes & Menu Định hướng (Router & Sidebar Spec)

- **Cấu trúc Route**:
  - `/internal/admin/payments` &rarr; Gọi `PaymentListPage.jsx`.
  - `/internal/admin/payments/:id` &rarr; Gọi `PaymentDetailPage.jsx`.
  
- **Cấu trúc Menu Sidebar**:
  - Tên hiển thị: `"Quản lý thanh toán"`
  - Biểu tượng: `CreditCard` (từ `lucide-react`)
  - Vị trí: Đứng sau `"Quản lý đặt vé"` và đứng trước `"Quản lý vé"` (đang tạm ngưng).
  - Trạng thái Active: Tự động sáng khi URL hiện tại bắt đầu bằng `/internal/admin/payments`.

- **Phân quyền Route (RBAC Check)**:
  - Cả hai routes đều được bọc bởi component `<ProtectedRoute allowedRoles={['ADMIN', 'STAFF']} redirectTo="/internal">`.
  - Bất kỳ cố gắng truy cập từ role `DRIVER` hay `CUSTOMER` đều bị từ chối và chuyển hướng về dashboard.

---

## 2. Đặc tả Giao diện Màn hình (Screen Specifications)

### 2.1. Màn hình Danh sách Thanh toán (Payment List Page)
- **Cấu trúc**:
  - Header: Tiêu đề `"Quản lý thanh toán"` + Mô tả nghiệp vụ.
  - Khung tìm kiếm nâng cao:
    - Input nhập từ khóa tìm kiếm: Liên kết với state `searchInput`.
    - Nút "Tìm kiếm" (biểu tượng `Filter`): Khi bấm sẽ sao chép giá trị `searchInput` vào state `filters.keyword` để kích hoạt API load dữ liệu (Applied-Filter pattern).
    - Hàng bộ lọc:
      - Select "Phương thức": Các tùy chọn: `-- Phương thức --`, `Tiền mặt`, `Chuyển khoản`, `VNPay`.
      - Select "Nhà cung cấp": Các tùy chọn: `-- Nhà cung cấp --`, `Tại quầy`, `VNPay`.
      - Select "Trạng thái": Các tùy chọn: `-- Trạng thái --`, `Chờ xử lý`, `Thành công`, `Thất bại`, `Đã hủy`.
      - Input "Từ ngày tạo" (`createdDateFrom`) & "Đến ngày tạo" (`createdDateTo`): Định dạng lịch `yyyy-MM-dd`.
  - Bảng dữ liệu giao dịch:
    - Hiển thị hiệu ứng loading skeleton 5 dòng trong lúc tải dữ liệu.
    - Hiển thị thông báo khi rỗng (không tìm thấy kết quả).
    - Cột Số tiền: Sử dụng hàm `formatCurrency` định dạng `đ` (ví dụ: `350.000đ`).
  - Thanh phân trang:
    - Hiển thị số lượng bản ghi hiện tại / tổng số bản ghi.
    - Nút "Trước" (disabled khi ở trang đầu), "Sau" (disabled khi ở trang cuối).
    - Chuyển đổi chỉ số trang: Client dùng trang 1-based, truyền tham số lên API dùng trang 0-based (`page = index - 1`).

### 2.2. Màn hình Chi tiết Thanh toán (Payment Detail Page)
- **Bảng tóm tắt trạng thái giao dịch (Alert Banner)**:
  - Trạng thái `SUCCESS` &rarr; Banner xanh lá, biểu tượng `CheckCircle`.
  - Trạng thái `FAILED` hoặc `CANCELLED` &rarr; Banner đỏ, biểu tượng `XCircle`.
  - Trạng thái `PENDING` &rarr; Banner vàng, biểu tượng `Clock`.
- **Phân chia 3 vùng dữ liệu**:
  - **Vùng 1: Thông tin thanh toán (Trái - trên)**:
    - Hiển thị mã thanh toán, số tiền (VND định dạng to), phương thức, nhà cung cấp, mã đối soát, thời gian thanh toán, thời gian tạo/cập nhật, ghi chú giao dịch.
  - **Vùng 2: Thông tin chuyến xe liên quan (Trái - dưới)**:
    - Hiển thị tuyến đường, mã chuyến, ngày khởi hành.
  - **Vùng 3: Khách hàng & Đặt vé (Phải)**:
    - Họ tên khách hàng, số điện thoại.
    - Liên kết Mã Booking: Clickable Link dẫn trực tiếp sang `/internal/admin/bookings/:id`.
    - Trạng thái Booking hiển thị badge tương ứng.
- **Thao tác**:
  - Nút "Quay lại" ở đầu trang (sử dụng biểu tượng `ArrowLeft`).
  - Nút "Chi tiết Booking" ở đầu trang (dẫn link sang booking).

---

## 3. Đặc tả Modal Xác nhận Thanh toán tại Quầy

- **Ràng buộc hiển thị**:
  - Chỉ hiển thị nút "Xác nhận thanh toán" tại trang chi tiết booking nếu `booking.status === 'PENDING_PAYMENT'`.
  - Nếu `booking.status === 'PAID'`, nút sẽ bị disabled kèm tooltip `"Booking đã được thanh toán"`.
- **Modal Fields & Validation**:
  - Trường `Phương thức thanh toán`: Radio chọn `CASH` hoặc `BANK_TRANSFER`. Mặc định chọn `CASH`.
  - Trường `Số tiền thanh toán`: Read-only, tự động hiển thị giá trị `booking.totalAmount` đã định dạng VND.
  - Trường `Mã giao dịch đối soát` (`transactionRef`): Ô nhập text.
    - **Quy tắc gợi ý**: Nếu phương thức là `BANK_TRANSFER`, hiển thị dòng chữ cảnh báo nhỏ bên dưới: `"Khuyến nghị nhập mã giao dịch khi thanh toán chuyển khoản."`
  - Trường `Ghi chú nội bộ`: Ô nhập textarea.
- **Chống spam double-submit**:
  - Khi người dùng bấm "Xác nhận":
    - Đặt trạng thái `submitLoading = true`.
    - Vô hiệu hóa toàn bộ input, nút "Hủy" và nút "Xác nhận".
    - Nút "Xác nhận" hiển thị icon loading spinner cùng văn bản `"Đang xử lý..."`.
- **Đồng bộ trạng thái tức thì**:
  - Sau khi API trả về thành công:
    - Đóng modal.
    - Reset các ô nhập liệu về mặc định.
    - Gọi lại hàm `fetchBooking()` và `fetchPayments()` của trang chi tiết booking ngay lập tức.
    - Trạng thái booking trên header tự động đổi sang badge xanh lá `"Đã thanh toán"`, sơ đồ ghế chuyển sang `"BOOKED"`, và giao dịch mới lập tức xuất hiện ở đầu bảng lịch sử giao dịch.

---

## 4. Đặc tả Xử lý lỗi Nghiệp vụ (Business Error UX Spec)

Mọi phản hồi lỗi từ API của `confirmCounterPayment` được ánh xạ sang ngôn ngữ tiếng Việt thân thiện:
1. `PAYMENT_ALREADY_SUCCESS` &rarr; `"Booking này đã được thanh toán trước đó."`
2. `BOOKING_NOT_PAYABLE` &rarr; `"Booking hiện không thể thanh toán."`
3. Lỗi khác &rarr; Trích xuất `err.response?.data?.message` hoặc `err.message` để hiển thị trên thông báo lỗi màu đỏ đầu trang chi tiết booking.
