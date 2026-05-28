# Danh sách kiểm tra chất lượng mã nguồn (Code Review Checklist)
# Mã Yêu cầu: BT-PAYMENT-001-FE - Quản lý Thanh toán phía Frontend

Tài liệu này đóng vai trò là danh sách các tiêu chí kỹ thuật dùng để đánh giá và duyệt mã nguồn của phân hệ quản lý thanh toán trước khi đưa vào nhánh chính.

---

## 1. Tiêu chí Kiến trúc & Tổ chức Mã nguồn (Architecture & Code Quality)
- [x] **Tách biệt Logic**: Các API call đều được đóng gói gọn gàng trong `paymentApi.js` thay vì gọi `axios` trực tiếp trong component.
- [x] **Cấu trúc Thư mục**: Các file page được đặt đúng cấu trúc thư mục quy định (`src/pages/internal/payments/`).
- [x] **Đặt tên chuẩn hóa**: Tên các Component và Route tuân theo camelCase / PascalCase đúng định dạng hiện tại của dự án.
- [x] **Dọn dẹp mã dư thừa**: Không để lại các câu lệnh `console.log` thử nghiệm không cần thiết, dọn dẹp các import không sử dụng.

---

## 2. Tiêu chí Bảo mật & Phân quyền (Security & Authorization)
- [x] **Kiểm soát Truy cập Route**: Các đường dẫn thanh toán mới đăng ký trong `src/App.jsx` được bọc cẩn thận bởi `ProtectedRoute` với tham số roles gồm `ADMIN` và `STAFF`.
- [x] **Kiểm soát hiển thị Sidebar**: Menu quản lý thanh toán chỉ hiển thị khi vai trò của user đăng nhập khớp với phân quyền.
- [x] **An toàn Token**: axios client đảm bảo đính kèm Header `Authorization: Bearer <token>` một cách tự động và đồng bộ trong tất cả các request.

---

## 3. Tiêu chí Nghiệp vụ & Giao diện người dùng (Business Logic & UX)
- [x] **Định dạng Tiền tệ**: Mọi nơi hiển thị số tiền thanh toán đều sử dụng hàm `formatCurrency()` và trả về đúng định dạng mong muốn `350.000đ` (có dấu chấm phân cách hàng nghìn và ký tự `đ` viết liền).
- [x] **Ràng buộc Booking PAID**: Nút thanh toán tại quầy bị vô hiệu hóa kèm tooltip `"Booking đã được thanh toán"` ngay khi trạng thái là `PAID`. Modal thanh toán không thể mở bằng bất cứ thao tác nào.
- [x] **Khóa Chống Double Submit**: Modal thanh toán ngăn chặn spam bằng cách thiết lập cờ `submitLoading` và vô hiệu hóa nút bấm xác nhận cùng các input field trong quá trình thực hiện API request.
- [x] **Đồng bộ Dữ liệu Tức thì**: Sau khi xác nhận thanh toán thành công, hệ thống tự động tải lại chi tiết booking và lịch sử thanh toán, cập nhật trạng thái đặt vé lên `PAID` và sơ đồ ghế sang `BOOKED` ngay lập tức mà không cần F5 trình duyệt.
- [x] **Lịch sử Giao dịch Sắp xếp Chuẩn**: Danh sách thanh toán tại chi tiết booking được sắp xếp chuẩn theo `paidAt DESC` và fallback `createdAt DESC`.
- [x] **Trạng thái Trống (Empty State)**: Có thiết kế thông điệp thân thiện khi không có dữ liệu lịch sử thanh toán.

---

## 4. Tiêu chí Xử lý Lỗi & Loading States (Error & Loading Handling)
- [x] **Loading Skeleton**: Bảng danh sách thanh toán hiển thị skeleton loading động (`animate-pulse`) khi chờ API phản hồi.
- [x] **Loading Spinner**: Màn hình chi tiết thanh toán và modal xác nhận có spinner quay tròn thông báo tiến trình cho nhân viên.
- [x] **Việt hóa Exception**: Lỗi backend `PAYMENT_ALREADY_SUCCESS` được dịch thành `"Booking này đã được thanh toán trước đó."`, và `BOOKING_NOT_PAYABLE` được dịch thành `"Booking hiện không thể thanh toán."`.
