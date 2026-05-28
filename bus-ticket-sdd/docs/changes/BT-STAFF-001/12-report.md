# Báo cáo Đánh giá Kỹ thuật Tổng kết - BT-STAFF-001

## 1. Kết quả Đạt được (Accomplishments)
Chiến dịch xây dựng phân hệ Quản lý Hồ sơ Nhân viên (`BT-STAFF-001`) đã được triển khai thành công rực rỡ trên dự án Backend `bus-ticket-be` và được tài liệu hóa 100% bằng tiếng Việt tại `bus-ticket-sdd`. Phân hệ đạt được các kết quả kỹ thuật vượt trội:
1. **Thiết kế JPA Entity và Enum đồng bộ**: Triển khai `StaffProfile` và enum `StaffPosition` với cấu trúc kiểu dữ liệu chuẩn chỉ, hỗ trợ kiểm soát xóa mềm bằng `deletedAt`.
2. **Logic Nghiệp vụ Bảo vệ tối đa (Full Bulletproof Validation)**:
   * *Mã nhân viên tự sinh*: Sinh mã tự động dạng `STF-0001` an toàn, chống trùng chéo lũy tiến.
   * *Email Source of Truth*: Email tự động đồng bộ theo email tài khoản liên kết làm chuẩn duy nhất.
   * *Xác thực và ngăn chặn chéo*: Ngăn tài khoản `ADMIN`, `DRIVER`, `CUSTOMER` liên kết với nhân viên. Đồng thời chặn liên kết nếu tài khoản đã gán cho hồ sơ Tài xế (`Driver`).
   * *Xóa mềm giải phóng người dùng*: Xóa mềm tự động ngắt liên kết `user = null` giúp tài khoản đó không bị kẹt, có thể tái sử dụng.
   * *Cho phép tái sử dụng số điện thoại*: Chỉ kiểm soát trùng lặp điện thoại trên các nhân viên đang hoạt động, mở khóa cho phép tái tuyển dụng nhân viên cũ đã bị xóa mềm.
3. **Tối ưu hóa Hiệu năng (Anti N+1 Query)**: Sử dụng cấu trúc truy vấn JPQL `LEFT JOIN FETCH` tại Repository để gom toàn bộ dữ liệu User liên kết vào duy nhất **1 câu SQL JOIN** khi tìm kiếm/liệt kê nhân sự.
4. **Phân quyền và Định dạng Chuẩn hóa**: Trả về ApiResponse thống nhất dạng `ApiResponse.success` và bảo mật phân quyền RBAC cấp Method `@PreAuthorize` an toàn.
5. **Seeder lũy đẳng**: Khởi tạo 3 hồ sơ nhân sự mẫu mượt mà, tự động quét và liên kết tài khoản đăng nhập `staff@test.com`.

---

## 2. Các Quyết định Kỹ thuật Chính (Technical Decisions)
* **JPQL JOIN FETCH thay vì Entity Graph**: Sử dụng JPQL fetch join trực tiếp trong phương thức truy vấn Repository giúp kiểm soát truy vấn rõ ràng, loại bỏ hoàn toàn các lỗi tải chậm (LazyInitializationException) khi Jackson thực hiện serialize DTO Response.
* **Ngắt liên kết User khi Xóa mềm (Nullify Foreign Key)**: Thay vì giữ nguyên liên kết ngoại dẫn đến tài khoản bị khóa vĩnh viễn không thể tái sử dụng, hành động xóa mềm chủ động đặt trường `user = null` giúp hệ thống quản trị người dùng linh hoạt tuyệt đối.
* **Không lưu chuỗi rỗng**: Chuẩn hóa toàn bộ các tham số đầu vào của form, nếu tọa độ hoặc thông tin liên kết rỗng sẽ lưu dưới dạng `null` thay vì chuỗi rỗng `""` để giữ tính toàn vẹn của các ràng buộc duy nhất trong database.
