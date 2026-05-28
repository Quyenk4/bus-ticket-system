# Review Checklist (Checklist tự đánh giá chất lượng)

## 1. Tính Toàn Vẹn và Bảo Mật (Security & Integrity)
- [x] Email của người dùng hoàn toàn bất biến (immutable), không bị thay đổi ngoài ý muốn bởi các request tham số.
- [x] Các trường nhạy cảm như vai trò (`roles`), kích hoạt (`active`), ngày tạo, ngày xóa không bao giờ bị ghi đè.
- [x] Mật khẩu không bao giờ được trả về dưới dạng bản rõ hay mã băm trong bất kỳ API phản hồi nào.
- [x] Kiểm soát mật khẩu cũ và mới an toàn thông qua hàm `matches()` của BCrypt thay vì kiểm tra bằng mắt thường.
- [x] Giới hạn độ dài mật khẩu mới tối đa là 72 ký tự để tránh rủi ro CPU Exhaustion từ thuật toán băm BCrypt.
- [x] Lớp Controller được bảo vệ bằng `@PreAuthorize("isAuthenticated()")` để chặn truy cập trái phép ở tầng Spring Security.

## 2. Thiết kế Nghiệp vụ & Null Safety
- [x] Thứ tự ưu tiên vai trò xác thực chính xác: `ADMIN > STAFF > DRIVER > CUSTOMER`.
- [x] Trả về tóm tắt hồ sơ liên kết dạng `null` an toàn thay vì ném lỗi ngoại lệ nếu một tài khoản mang vai trò nhân viên hoặc tài xế nhưng chưa được liên kết hồ sơ nghiệp vụ.
- [x] Việc cập nhật thông tin cá nhân của người dùng sẽ tự động đồng bộ sang hồ sơ `StaffProfile` hoặc `Driver` liên kết và cập nhật thời gian thay đổi (`updatedAt`) chính xác.

## 3. Quy chuẩn Mã nguồn & Đóng gói
- [x] Dự án biên dịch thành công (`mvn clean compile`) không có bất kỳ lỗi logic nào.
- [x] Toàn bộ suite kiểm thử tự động chạy qua mượt mà (`mvn test`) không có lỗi kiểm định.
- [x] Các thông điệp lỗi tiếng Việt thân thiện, rõ nghĩa được trả về thông qua wrapper chuẩn `ApiResponse`.
