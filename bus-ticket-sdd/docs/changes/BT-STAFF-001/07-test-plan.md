# Kế hoạch Kiểm thử Phân hệ Nhân sự - BT-STAFF-001

## 1. Phạm vi Kiểm thử tự động (Unit Test Scope)
Hệ thống sử dụng các bài kiểm thử đơn vị độc lập được thiết lập tại tệp [StaffProfileServiceTest.java](file:///c:/Doan/bus-ticket-be/src/test/java/com/quyen/bus_ticket_be/service/StaffProfileServiceTest.java) sử dụng framework Mockito để kiểm soát toàn bộ các chốt chặn nghiệp vụ nghiêm ngặt:
1. **Kiểm thử tự động sinh mã nhân viên**: Gọi hàm tạo mới hồ sơ nhân sự với mã `staffCode` để trống -> Xác minh hệ thống tự động sinh mã dạng `STF-0001` dựa trên bộ đếm tăng dần an toàn.
2. **Kiểm thử chặn liên kết tài khoản Tài xế**: Cố tình liên kết hồ sơ nhân viên với tài khoản có vai trò `DRIVER` -> Xác minh hệ thống chặn lại và ném ra ngoại lệ có mã lỗi `ErrorCode.STAFF_USER_INVALID_ROLE`.
3. **Kiểm thử chặn liên kết tài khoản Quản trị**: Liên kết hồ sơ nhân viên với tài khoản `ADMIN` -> Xác minh hệ thống ném ra ngoại lệ tương tự.
4. **Kiểm thử chặn liên kết trùng lặp tài khoản**: Liên kết tài khoản `staffUser` với hồ sơ nhân viên thứ nhất, sau đó cố tình liên kết tài khoản đó với hồ sơ nhân viên thứ hai -> Xác minh hệ thống chặn lại và ném lỗi `STAFF_USER_ALREADY_LINKED`.
5. **Kiểm thử cho phép tái sử dụng số điện thoại của nhân viên cũ**: Khởi tạo hồ sơ nhân viên có số điện thoại `0909999888` trùng với số điện thoại của một hồ sơ nhân sự cũ đã bị xóa mềm -> Xác minh hệ thống cho phép tạo thành công mà không báo lỗi trùng điện thoại.

---

## 2. Kế hoạch Kiểm thử thủ công (Manual API UAT)
Sử dụng công cụ Postman gửi các request HTTP kiểm xác phản hồi từ Controller:
1. **Kiểm tra quyền truy cập (RBAC Endpoint Control)**:
   * Đăng nhập bằng tài khoản quản trị (`ADMIN`) -> Thực hiện tạo, cập nhật, xóa mềm và liên kết người dùng -> Xác minh hệ thống phản hồi mã trạng thái `200 OK` hoặc `201 Created` và bao bọc bởi `ApiResponse.success`.
   * Đăng nhập bằng tài khoản nhân viên (`STAFF`) -> Thực hiện chỉnh sửa hồ sơ hoặc liên kết người dùng -> Xác minh hệ thống chặn lại và trả về mã lỗi `403 Forbidden`.
   * Đăng nhập bằng tài khoản khách hàng hoặc tài xế -> Thực hiện xem danh sách nhân sự -> Xác minh hệ thống trả về mã lỗi `403 Forbidden`.
2. **Kiểm tra nghiệp vụ xóa mềm (Soft Delete Outcome)**:
   * Gửi request `DELETE /api/v1/staff-profiles/{id}` -> Xác minh hồ sơ nhân sự được cập nhật `active = false` và ghi nhận `deletedAt`, đồng thời thuộc tính liên kết `user` được đặt thành `null`.
   * Gửi request `GET /api/v1/staff-profiles` -> Xác minh danh sách trả về hoàn toàn loại trừ bản ghi vừa xóa mềm.
