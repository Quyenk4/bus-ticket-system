# Danh sách kiểm tra đánh giá (Review Checklist)

## 1. Kiến trúc (Architecture)
- [x] Lớp Exception nghiệp vụ tùy chỉnh (`AppException`, `ErrorCode`) đã được phân tách và tích hợp vào handler.
- [x] Entity `Route` thiết lập chính xác các quan hệ `@ManyToOne` đến `Station` với FetchType là `LAZY`.
- [x] Các trường kiểm toán và xóa mềm (`active`, `deletedAt`) được định nghĩa đúng.

## 2. Bảo mật & Phân quyền (Security & Authorization)
- [x] Các Endpoint GET được phân quyền cho `ADMIN` và `STAFF` (`hasAnyAuthority('ADMIN', 'STAFF')`).
- [x] Các Endpoint thay đổi dữ liệu (POST, PUT, PATCH status) chỉ cho phép `ADMIN` (`hasAuthority('ADMIN')`).
- [x] Các role `CUSTOMER` và `DRIVER` không thể tiếp cận các endpoint này (trả về 403 Forbidden).

## 3. Thiết kế & Hiệu năng API (API Design & Performance)
- [x] Tuyệt đối không dùng `JOIN FETCH` cùng với `Page<Route>` để phân trang.
- [x] Sử dụng `@EntityGraph(attributePaths = {"departureStation", "arrivalStation"})` trên phương thức phân trang để tối ưu hóa truy vấn SQL và ngăn lỗi `HHH000104`.
- [x] Định dạng DTO response trả về phẳng (flattened fields), không trả về nested object bến xe dư thừa.

## 4. Quy tắc nghiệp vụ (Business Rules)
- [x] Áp dụng validate Regex `^[A-Z0-9-]+$` cho mã tuyến đường tại cả DTO và Service Layer.
- [x] Kiểm tra tính duy nhất của mã tuyến đường khi tạo mới và cập nhật (không trùng lặp mã).
- [x] Kiểm tra trạm đi và trạm đến phải khác nhau.
- [x] Chặn tạo/sửa tuyến đường nếu trạm đi hoặc trạm đến có `active = false` (ném ngoại lệ `STATION_INACTIVE`).

## 5. Xóa mềm (Soft Delete)
- [x] Thao tác vô hiệu hóa tuyến đường (Soft Delete) thực hiện thông qua `active = false` và lưu `deletedAt = LocalDateTime.now()`.
- [x] Không sử dụng xóa cứng khỏi cơ sở dữ liệu.
