# Tài liệu Yêu cầu Thay đổi - BT-STAFF-001

## 1. Thông tin chung
* **Mã Yêu Cầu**: `BT-STAFF-001`
* **Tiêu đề**: Phát triển Tính năng Quản lý Hồ sơ Nhân viên (Staff Profile Management)
* **Dự án tác động**: `bus-ticket-be`
* **Mức độ ưu tiên**: Cao
* **Trạng thái**: Hoàn thành

---

## 2. Bối cảnh & Mục tiêu
Hiện tại, hệ thống đã hoàn tất các phân hệ xác thực, quản lý người dùng, quản lý tài xế, quản lý bến xe, tuyến đường, chuyến xe, booking và soát vé check-in. Đối với phân hệ quản lý nhân viên, vai trò `STAFF` hiện mới chỉ tồn tại ở dạng một vai trò (Role) gán cho tài khoản đăng nhập mà chưa có Hồ sơ thông tin nghiệp vụ chi tiết (Staff Profile).

Để hoàn thiện hệ thống Quản trị nội bộ (Internal Web), cần xây dựng tính năng Quản lý Hồ sơ Nhân viên (Staff Profile Management) nhằm quản lý thông tin nghiệp vụ cho các vị trí:
* Nhân viên bán vé (Ticket Seller)
* Nhân viên điều hành (Operator)
* Nhân viên soát vé (Check-in Staff)
* Quản lý (Manager)

---

## 3. Phạm vi triển khai
### 3.1. Các chức năng phát triển (In Scope)
* Thực thể `StaffProfile` và danh mục vị trí `StaffPosition`.
* Các API RESTful đầy đủ CRUD cho Hồ sơ nhân viên.
* Các logic nghiệp vụ:
  * Tự động sinh mã nhân viên chuẩn hóa dạng `STF-0001`, `STF-0002` nếu bỏ trống.
  * Chuẩn hóa và đồng bộ hóa Email lấy từ tài khoản `User` liên kết làm gốc.
  * Xác thực nghiêm ngặt vai trò người dùng liên kết (chỉ cho phép liên kết tài khoản có vai trò `STAFF`).
  * Cơ chế bảo vệ xung đột hồ sơ: Ngăn không cho phép một tài khoản người dùng liên kết đồng thời với cả hồ sơ Tài xế (`Driver`) và hồ sơ Nhân viên (`StaffProfile`).
  * Cho phép tái sử dụng số điện thoại của các hồ sơ đã bị xóa mềm (soft-deleted).
  * Chặn các thao tác cập nhật, liên kết/hủy liên kết trên các hồ sơ đã bị xóa mềm.
* Đóng gói kết quả đầu ra chuẩn hóa bằng `ApiResponse.success` và bảo mật phân quyền RBAC ở cấp độ Method.

### 3.2. Giới hạn phạm vi (Out of Scope)
* Không phát triển các tính năng HRM đầy đủ như chấm công, tính lương, quản lý ca làm việc, KPI hoặc nghỉ phép.
