# Danh mục Đánh giá Chất lượng Mã nguồn - BT-STAFF-001

Dưới đây là danh mục tự kiểm soát chất lượng kỹ thuật lập trình đã được áp dụng triệt để:

## 1. Tiêu chuẩn Thiết kế mã nguồn và Hiệu năng (Performance & Clean Code)
* [x] **Giải quyết N+1 Query**: Đã sử dụng JPQL `JOIN FETCH` để nạp đồng thời `user` trong danh sách nhân viên, đảm bảo hiệu suất cơ sở dữ liệu tối đa.
* [x] **Xử lý Xóa mềm đồng bộ**: Đã loại trừ hoàn toàn các bản ghi bị xóa mềm (`deletedAt IS NULL`) ra khỏi các luồng nghiệp vụ tìm kiếm, cập nhật và liên kết thông qua cấu hình JPQL Repository.
* [x] **Giải phóng Khóa ngoại khi xóa**: Đã tự động ngắt liên kết `user = null` trên hồ sơ nhân viên bị xóa mềm để tài khoản người dùng tương ứng không bị khóa vĩnh viễn, có thể tái sử dụng để liên kết với hồ sơ nhân sự mới nếu cần.
* [x] **Bảo mật An toàn dữ liệu nhạy cảm**: Tuyệt đối không trả về thực thể `User` gốc hay các trường mật khẩu, mã hash ra ngoài API, chỉ đóng gói và phơi bày thuộc tính cần thiết thông qua DTO `StaffProfileResponse`.

---

## 2. Tiêu chuẩn Nghiệp vụ Nhân sự (Business Rules Consistency)
* [x] **Sinh mã an toàn và Lũy đẳng**: Cơ chế tự động bù số thứ tự mã nhân viên hoạt động tốt kể cả khi có khoảng trống dữ liệu bị xóa trước đó.
* [x] **Độc quyền vai trò Nghiệp vụ (Conflict Safety)**: Cơ chế kiểm duyệt chéo bảo đảm một tài khoản không bao giờ bị trùng vai trò giữa Tài xế (`Driver`) và Nhân viên (`StaffProfile`).
* [x] **Đồng bộ hóa Email**: Bảo đảm email của hồ sơ nhân viên luôn luôn được cập nhật trùng khớp 100% với email gốc trên tài khoản người dùng đăng nhập.
* [x] **Tái sử dụng Số điện thoại**: Chặn trùng lặp số điện thoại của các nhân viên đang làm việc, đồng thời mở khóa cho phép đăng ký lại số điện thoại của các nhân viên cũ đã bị xóa mềm.
