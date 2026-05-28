# 05 - Danh Sách Kiểm Tra Dành Cho Reviewer (Review Checklist)

Reviewer vui lòng sử dụng tài liệu này để rà soát chất lượng code (Code Review) đối chiếu với các yêu cầu đề ra.

- [ ] **Architecture Consistency**: Mã nguồn tuân thủ đúng với mô hình đã thống nhất của các chức năng (Bus, Route, Station) chưa? Có bọc trả về bằng `ApiResponse<T>` không? Có dùng UUID thay vì integer cho Primary Key không?
- [ ] **Soft Delete Verification**: Tính năng thay đổi trạng thái (Tạm ngưng) có cập nhật field `deletedAt` đúng chuẩn không? Backend không cho phép tạo API `DELETE` đúng chưa?
- [ ] **Security Verification**: Các API có được bảo vệ bằng Annotation `@PreAuthorize` chưa? Role đã sử dụng `hasAuthority` và đảm bảo không dùng prefix `ROLE_`?
- [ ] **Validation Verification**: Dữ liệu gửi lên thông qua API Post/Put đã được validate bằng Annotation (Hibernate Validator) chặt chẽ không?
  - Phone: Kiểm tra đúng format VN.
  - License Expiry Date: Đã bị ràng buộc luôn nằm ở tương lai chưa?
- [ ] **Pagination Verification**: Phân trang có đảm bảo bắt đầu bằng `page=0` (Zero-indexed) không? Dữ liệu trả ra đã là cấu trúc `Page<T>`?
- [ ] **Error Handling Verification**: Các ngoại lệ trùng mã, trùng điện thoại, số CCCD được ném vào `AppException` với các mã ErrorCode thích hợp chưa?
- [ ] **Seeder Safety Verification**: Lớp mồi dữ liệu giả `DriverSeeder` đã gắn `@ConditionalOnProperty("app.seed.enabled")` để ngăn chạy trên Production chưa?
- [ ] **Compile/Test Verification**: Source code compile không dính lỗi Cú pháp? Pass 100% test? (Yêu cầu review check CI/CD pipeline hoặc kết quả `mvn test`).
