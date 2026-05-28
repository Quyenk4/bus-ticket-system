# Kế hoạch Kiểm thử (Test Plan)

## 1. Kiểm thử API (API Testing)
- Kiểm tra tất cả các endpoint tuân thủ các tiêu chuẩn REST.
- Kiểm tra mã trạng thái HTTP chính xác (200, 201, 400, 403, 404).
- Kiểm tra payload response khớp với cấu trúc `ApiResponse<T>`.
- Kiểm tra tính năng Phân trang hoạt động chính xác trên các endpoint danh sách (list endpoints).

## 2. Kiểm thử Validation (Validation Testing)
- Kiểm thử việc tạo một Station với code trùng lặp.
- Kiểm thử thiếu các trường bắt buộc (name, province, code).
- Kiểm thử vĩ độ không hợp lệ (ví dụ: -95 hoặc 100).
- Kiểm thử kinh độ không hợp lệ (ví dụ: -200 hoặc 200).
- Kiểm thử thứ tự hiển thị (display order) âm.

## 3. Kiểm thử Phân quyền (Authorization Testing)
- Xác thực với tư cách ADMIN: Kiểm tra việc thực thi thành công của POST, PUT, DELETE, GET.
- Xác thực với tư cách STAFF: Kiểm tra thành công cho GET; kiểm tra HTTP 403 cho POST, PUT, DELETE.
- Xác thực với tư cách DRIVER/CUSTOMER: Kiểm tra HTTP 403 cho tất cả các endpoint.

## 4. Kiểm thử UI (Internal Web) (UI Testing)
- Kiểm tra việc render bảng và phân trang.
- Kiểm tra tính năng Tìm kiếm và Lọc cập nhật dữ liệu bảng chính xác.
- Kiểm tra các form Create/Edit kích hoạt validations một cách hợp lý.
- Kiểm tra hộp thoại xác nhận xóa mềm xuất hiện và hoạt động.
- Kiểm tra các Tabs hiển thị chính xác Điểm đón và Điểm trả trong giao diện chi tiết.

## 5. Kiểm thử Hồi quy (Regression Testing)
- Đảm bảo các luồng Xác thực người dùng tiêu chuẩn không bị ảnh hưởng.
- Đảm bảo không ảnh hưởng đến các cấu trúc BaseEntity hiện có.
