# 01 - Nguồn Tham Khảo (Sources)

Tài liệu thiết kế và quá trình phát triển Module Driver Management được tham chiếu từ các nguồn kiến trúc nội bộ của dự án nhằm đảm bảo tính nhất quán cao nhất.

## 1. Existing Project Architecture
- **Soft Delete Pattern**: Kế thừa cơ chế sử dụng cờ boolean kết hợp timestamp (`deletedAt = now()` thay vì thực thi lệnh `DELETE` trong database) từ các module trước.
- **ApiResponse Wrapper**: Toàn bộ dữ liệu trả về cho client đều phải được bọc trong class generic `ApiResponse<T>`, với các thông điệp và mã lỗi thống nhất.
- **UUID Architecture**: Sử dụng UUID loại 4 làm Khóa chính (Primary Key) mặc định cho toàn bộ các Entity, thay thế cho ID tự tăng nguyên thủy, giúp bảo mật hơn và hỗ trợ phân tán dữ liệu tốt hơn.
- **GlobalExceptionHandler**: Tuân thủ và kế thừa bộ xử lý Exception trung tâm thông qua `ErrorCode.java`.

## 2. Các Module Liên Quan (Reference Modules)
- **BT-STATION-001 (Station Module)**: Tham khảo luồng xử lý Search/Filter với Repository `@Query` cho việc tìm kiếm đa trường không phân biệt hoa thường (LOWER LIKE).
- **BT-ROUTE-001 (Route Module)**: Tham khảo cách phân quyền sử dụng biểu thức `@PreAuthorize("hasAnyAuthority('ADMIN', 'STAFF')")`.
- **BT-BUS-001 (Bus Module)**: Tham khảo cách sinh mồi dữ liệu tự động an toàn trong Database dựa vào Spring `CommandLineRunner` và `@ConditionalOnProperty`.

## 3. Core Framework & Standards
- **Spring Boot 3.x**: Framework cốt lõi quản lý IoC, Web MVC, và Data JPA.
- **Hibernate / JPA**: Công nghệ Object-Relational Mapping (ORM) cho việc query và thao tác dữ liệu.
- **JSON Web Token (JWT)**: Chuẩn bảo mật sử dụng chung toàn hệ thống, xác thực qua token được cấp phép ở module Auth.
- **SQL Server Naming Convention**: Cơ chế tự động ánh xạ từ `camelCase` sang `snake_case` đối với các field trong Table Database. Cột trạng thái sử dụng `BIT` (Boolean).
