# 05-review-checklist.md: Danh sách kiểm tra rà soát mã nguồn

## 1. JPA Entity & Database Mapping
- [x] Thực thể `Ticket` ánh xạ bảng `tickets` kế thừa đúng cấu hình.
- [x] Không tồn tại cột `active` hay `deletedAt` cho vé (lịch sử lưu trữ bất biến).
- [x] Thiết lập các quan hệ `fetch = FetchType.LAZY` để tối ưu truy vấn SQL, giảm thiểu `N+1 Query`.
- [x] Cấu hình unique index cho cột `code` và `qrCode` thành công trong định nghĩa `@Table`.

## 2. API Design & Security
- [x] REST Controller thiết lập các phân vai trò `@PreAuthorize("hasAnyAuthority(...)")` đúng đắn không có tiền tố `ROLE_`.
- [x] Nhân viên lái xe (`DRIVER`) bị giới hạn nghiêm ngặt, chỉ được gọi các API check-in và tra cứu theo mã code.
- [x] Phản hồi API chuẩn hóa theo định dạng `ApiResponse`.

## 3. Transaction and Exceptions Handling
- [x] Luồng xuất vé tự động `generateTicketsForBooking` chạy trong giao dịch thanh toán `@Transactional` đảm bảo tính toàn vẹn (rollback nếu lỗi).
- [x] Ngoại lệ được kiểm soát thông qua `AppException` và định nghĩa lỗi tập trung trong `ErrorCode`.
- [x] Quy trình check-in kiểm soát chặt chẽ trạng thái chuyến xe (`BOARDING`/`RUNNING`) và thời gian tối đa (120 phút trước khi chạy).
- [x] Thuật toán sinh mã vé an toàn chống trùng lặp hoạt động tin cậy qua cơ chế retry loop.
