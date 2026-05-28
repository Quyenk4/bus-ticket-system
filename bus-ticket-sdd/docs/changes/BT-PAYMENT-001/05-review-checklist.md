# 05-review-checklist.md: Bảng tự đánh giá chất lượng mã nguồn (Self-Review)

## 1. Tính đúng đắn của logic nghiệp vụ (Business Logic Accuracy)
- [x] Đã thiết kế cấu trúc Booking != Payment đúng theo tài liệu đặc tả:
  - Booking giữ ghế và lưu trữ thông tin chuyến xe khách hàng đặt.
  - Payment lưu giữ vết dòng tiền thanh toán cho Booking.
- [x] Bắt buộc thanh toán tại quầy chỉ nhận `CASH` hoặc `BANK_TRANSFER`, chặn bất kỳ phương thức nào khác.
- [x] Đã kiểm soát an toàn trạng thái Booking: Chặn thanh toán nếu trạng thái Booking hiện tại là `CANCELLED`, `EXPIRED`, hoặc `PAID`.
- [x] Đã bảo vệ TripSeat trong giao dịch thanh toán: Chỉ cho phép chuyển đổi ghế từ `HOLDING` -> `BOOKED`. Không được chạm vào `AVAILABLE`, `BLOCKED`, `BOOKED`.
- [x] Phương thức nghiệp vụ `confirmCounterPayment` được bọc bằng `@Transactional` để đảm bảo commit/rollback đồng bộ.

## 2. Thiết kế API và cấu trúc DTO
- [x] Đã thiết kế API Endpoint tuân thủ chuẩn RESTful API.
- [x] Response DTO (`PaymentResponse`) đã làm phẳng đầy đủ các thông tin phục vụ Frontend kết xuất lịch sử giao dịch dễ dàng: `bookingStatus`, `bookingType`, `tripCode`, `routeName`.
- [x] Sắp xếp danh sách mặc định theo `createdAt DESC` để hiển thị giao dịch mới nhất lên đầu tiên.

## 3. An toàn bảo mật và Phân quyền (Security & Permissions)
- [x] Tất cả Endpoint nghiệp vụ được cấu hình an toàn bằng `@PreAuthorize("hasAnyAuthority('ADMIN', 'STAFF')")`. Chặn tuyệt đối các vai trò `DRIVER` hay `CUSTOMER` truy cập hệ thống nghiệp vụ tài chính của nhân viên quầy.

## 4. Biên dịch và Kiểm thử
- [x] Dự án biên dịch thành công 100% không gặp lỗi cú pháp hay thiếu thư viện phụ thuộc.
- [x] Đã chạy toàn bộ bộ kiểm thử tự động để đảm bảo không xảy ra lỗi hồi quy (regression errors).
