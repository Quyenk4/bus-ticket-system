# Báo cáo Kết quả Kiểm thử Phân hệ Nhân viên - BT-STAFF-001

## 1. Kết quả Kiểm thử tự động (Unit Testing Outcomes)
Các bài kiểm thử đơn vị độc lập tại [StaffProfileServiceTest.java](file:///c:/Doan/bus-ticket-be/src/test/java/com/quyen/bus_ticket_be/service/StaffProfileServiceTest.java) sử dụng framework Mockito đã chạy thành công 100% với các thông số đo đạc cụ thể:

* **createStaffProfile_AutoGenerateStaffCode_Success**:
  * *Mục tiêu*: Xác minh khả năng sinh mã tự động an toàn khi bỏ trống mã trong yêu cầu tạo mới.
  * *Kết quả*: **ĐẠT (PASSED)**. Hệ thống tự động đếm và gán mã `STF-0001` dựa trên bộ đếm Jpa.
* **linkUser_RoleDriverRejected_ThrowsException**:
  * *Mục tiêu*: Xác minh cơ chế chặn tài khoản lái xe gán cho hồ sơ nhân viên.
  * *Kết quả*: **ĐẠT (PASSED)**. Trả về đúng mã lỗi `STAFF_USER_INVALID_ROLE`.
* **linkUser_RoleAdminRejected_ThrowsException**:
  * *Mục tiêu*: Xác minh cơ chế chặn tài khoản quản trị gán cho hồ sơ nhân viên.
  * *Kết quả*: **ĐẠT (PASSED)**. Trả về lỗi `STAFF_USER_INVALID_ROLE`.
* **linkUser_SameUserTwiceRejected_ThrowsException**:
  * *Mục tiêu*: Kiểm xác ngăn cản một tài khoản người dùng liên kết đồng thời với hai hồ sơ nhân viên đang hoạt động.
  * *Kết quả*: **ĐẠT (PASSED)**. Trả về đúng mã lỗi `STAFF_USER_ALREADY_LINKED`.
* **existsByPhone_SoftDeletedPhoneReuseAllowed_Success**:
  * *Mục tiêu*: Xác minh số điện thoại của nhân viên cũ đã nghỉ việc (đã bị xóa mềm) có thể được đăng ký lại cho nhân sự mới.
  * *Kết quả*: **ĐẠT (PASSED)**. Cho phép tạo mới hồ sơ thành công mà không gây xung đột trùng điện thoại.

---

## 2. Kết quả Biên dịch dự án (Spring Boot Compilation)
* **Câu lệnh**: `mvn clean compile`
* **Thời gian hoàn thành**: 1 phút 9 giây
* **Kết quả**: **Thành công 100% (BUILD SUCCESS)**
* **Phân tích**:
  * 182 tệp mã nguồn Java (bao gồm 9 lớp Java mới viết) biên dịch thành công hoàn hảo dưới trình biên dịch javac Release 17.
  * Không phát sinh bất kỳ lỗi cú pháp hoặc cảnh báo nghiêm trọng nào trong phân hệ.
