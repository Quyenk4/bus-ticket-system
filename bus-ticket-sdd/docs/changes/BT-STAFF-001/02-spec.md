# Đặc tả Quy tắc Nghiệp vụ và Luồng xử lý - BT-STAFF-001

## 1. Quy tắc Sinh Mã Nhân viên Tự động (Staff Code Autogeneration)
* Nếu người dùng bỏ trống mã nhân viên khi tạo mới, hệ thống tự động tính toán mã theo định dạng `STF-XXXX` (trong đó `XXXX` là số thứ tự tăng dần từ tổng số bản ghi trong bảng).
* Cơ chế tự động bù số thứ tự (Uniqueness loop): Hệ thống kiểm tra trùng lặp trong một vòng lặp `while` để tránh đè lên các mã được nhập thủ công từ trước hoặc các khoảng trống do bản ghi cũ bị xóa.
* Chuẩn hóa: Toàn bộ mã nhân viên luôn được chuẩn hóa viết HOA (`toUpperCase()`) và cắt khoảng trắng thừa (`trim()`).

---

## 2. Đồng bộ hóa Email (Email Source of Truth)
* Khi hồ sơ nhân viên được liên kết với một tài khoản `User`:
  * Thuộc tính `User.email` trở thành **Nguồn gốc dữ liệu chuẩn duy nhất** (Source of Truth).
  * Hệ thống tự động đồng bộ hóa thuộc tính `email` của `StaffProfile` khớp hoàn toàn với `User.email`.
  * Không cho phép có bất kỳ sự sai lệch dữ liệu email nào giữa hai bảng sau khi đã liên kết thành công.

---

## 3. Xác thực Vai trò và Chống xung đột Hồ sơ (Authentication & Safety Gating)
* **Xác thực vai trò**: Một tài khoản `User` chỉ được phép liên kết với `StaffProfile` nếu có chứa vai trò `"STAFF"`. Hệ thống từ chối liên kết các tài khoản có vai trò `ADMIN`, `DRIVER`, hoặc `CUSTOMER`.
* **Chống xung đột đa phân hệ (Driver conflict safety)**: Một tài khoản `User` duy nhất tại một thời điểm chỉ được phép đóng vai trò là một đối tượng nghiệp vụ duy nhất.
  * Nếu tài khoản đã được liên kết với hồ sơ Tài xế (`User.driver != null`), hệ thống sẽ chặn và ném lỗi `DRIVER_ALREADY_LINKED` nếu cố tình liên kết nó với hồ sơ Nhân viên.

---

## 4. Quy tắc Trạng thái Xóa mềm (Soft Delete Safety)
* Khi thực hiện hành động xóa nhân viên, hệ thống sẽ:
  * Đặt trạng thái hoạt động `active = false`.
  * Cập nhật thời điểm xóa `deletedAt = LocalDateTime.now()`.
  * **Giải phóng liên kết người dùng**: Đặt thuộc tính `user = null` trên hồ sơ bị xóa mềm để giải phóng tài khoản đăng nhập đó, cho phép tài khoản đó có thể liên kết với một hồ sơ nhân viên mới trong tương lai.
* Hệ thống chặn toàn bộ các thao tác nghiệp vụ cập nhật (`update`), liên kết (`linkUser`) hoặc hủy liên kết (`unlinkUser`) trên các hồ sơ đã bị xóa mềm.

---

## 5. Tái sử dụng Số điện thoại (Phone Uniqueness)
* Số điện thoại `phone` của nhân viên là duy nhất trong số các hồ sơ **đang hoạt động** (`deletedAt IS NULL`).
* Cho phép tái đăng ký số điện thoại của nhân viên đã bị xóa mềm, hỗ trợ hoàn hảo kịch bản nhân viên cũ nghỉ việc (đã xóa mềm hồ sơ) và sau đó được tuyển dụng lại.
