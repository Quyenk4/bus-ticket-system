# Sources & Assets

## 1. Nền tảng cấu trúc (Platform & Libraries)
- **Framework**: Spring Boot 3.x
- **Security**: Spring Security (JWT-based State-less authentication)
- **Database**: JPA / Hibernate (SQL Server / H2)
- **Utilities**: Lombok, Spring Validation (`@NotBlank`, `@Size`, `@Pattern`)
- **Testing**: JUnit 5, Mockito

## 2. Kế thừa kiến trúc (Architecture Inheritance)
- **SecurityContextHolder**: Sử dụng `SecurityContextHolder.getContext().getAuthentication().getName()` để trích xuất email của người dùng đang đăng nhập hiện tại từ JWT token đã được phân tích bởi `JwtAuthenticationFilter`.
- **BCrypt Password Encoder**: Sử dụng PasswordEncoder đã được đăng ký Bean trong `SecurityConfig.java` để so sánh mật khẩu cũ bằng hàm `matches` và mã hóa mật khẩu mới trước khi lưu.
- **Audit Fields**: Kế thừa các trường thời gian tự động cập nhật `@UpdateTimestamp` (`updatedAt`) của thực thể `User`, `StaffProfile`, và `Driver` để đảm bảo thời gian cập nhật nhất quán khi thực hiện đồng bộ.

## 3. Ràng buộc bảo mật hồ sơ (Hardened Security Constraints)
- **Bảo mật mật khẩu**:
  - Trí khoảng trắng (`trim()`) cẩn thận đầu vào mật khẩu để tránh các chuỗi ký tự rỗng vượt qua kiểm tra validation.
  - Chặn mật khẩu dài quá 72 ký tự nhằm ngăn ngừa tấn công vắt kiệt tài nguyên CPU (CPU exhaustion) của thuật toán băm BCrypt.
  - Chặn sử dụng lại mật khẩu cũ bằng cách kiểm tra: `passwordEncoder.matches(newPassword, user.getPassword())`.
- **Ràng buộc chỉnh sửa**:
  - Chỉ ánh xạ các trường `fullName` và `phone` vào thực thể `User`.
  - Không cho phép param pollution/escalation ghi đè lên email, active status, hay roles.
