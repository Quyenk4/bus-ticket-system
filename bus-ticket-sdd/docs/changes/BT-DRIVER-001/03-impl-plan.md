# 03 - Kế Hoạch Triển Khai (Implementation Plan)

## 1. Tổng Quan Kiến Trúc (Architecture)
Tính năng Quản lý Tài xế được thiết kế nghiêm ngặt theo kiến trúc Layered Architecture truyền thống của Spring Boot.
Luồng xử lý (Data Flow): `Request` -> `DriverController` -> `DriverServiceImpl` -> `DriverRepository` -> `Database (SQL Server)`.

## 2. Chi Tiết Triển Khai Các Tầng
### 2.1. Entity Layer
- Thiết lập `Driver.java` kèm các annotation của JPA (`@Entity`, `@Table`, `@Column` cho unique constraints và size).
- Định nghĩa Enum `LicenseClass.java`.
- **Tại sao dùng UUID?**: Mã hóa UUID loại 4 tránh việc dò rỉ số lượng nhân viên thực tế của công ty (Insecure Direct Object Reference), đồng thời an toàn cho hệ thống mở rộng phân tán sau này.
- **Tại sao dùng Soft Delete?**: Hồ sơ tài xế liên kết mật thiết tới Lịch sử chuyến đi và Báo cáo lương/thu nhập. Nếu xóa vĩnh viễn (Hard Delete) sẽ phá vỡ toàn vẹn dữ liệu (Data Integrity). Do đó, sử dụng kết hợp `active = false` và `deletedAt` ghi dấu ngày nghỉ việc.

### 2.2. DTO Layer
- `DriverRequest.java`: Chứa các annotation xác thực input (`@NotBlank`, `@Pattern` Regex sđt Việt Nam, `@Email`, `@Future` cho hạn bằng lái).
- `DriverResponse.java`: Chứa cấu trúc Flattened. Lý do: Giảm thiểu công sức render bên Frontend, trả thẳng các thuộc tính Label tiếng Việt sẵn sàng dùng để hiển thị trên UI.

### 2.3. Repository Layer
- `DriverRepository.java` extends `JpaRepository`.
- Định nghĩa hàm `@Query` cho việc tìm kiếm. Áp dụng kỹ thuật đối sánh động `(:keyword IS NULL OR LOWER(d.fullName) LIKE ...)` để tối ưu hóa hiệu suất tìm kiếm chỉ với một truy vấn thay vì nhiều hàm phụ.
- Đảm bảo kiểm tra Unique chừa ra các record đã Soft Delete (`existsByCodeAndDeletedAtIsNull`).

### 2.4. Service Layer
- Giao diện `DriverService` định nghĩa hợp đồng hành vi.
- Lớp `DriverServiceImpl` triển khai logic kinh doanh. Tách riêng hàm `validateUniqueFields` để dùng chung cho cả chức năng `createDriver` và `updateDriver`.
- Kiểm soát logic ném ngoại lệ: Nếu phát hiện trùng sẽ Throw `AppException` theo cấu trúc quy chuẩn hiện có của hệ thống.

### 2.5. Controller Layer
- Phân tách quyền truy cập rõ ràng. Sử dụng `@PreAuthorize` của Spring Security.
- **Tại sao dùng hasAuthority thay vì hasRole?**: Đây là tiêu chuẩn nội bộ dự án, database lưu các quyền hạn dưới dạng authority thô (không có tiền tố `ROLE_`). Do đó, `hasAuthority('ADMIN')` là phương án tương thích và chính xác nhất.

### 2.6. Exception Handling
- Thêm các constant vào `ErrorCode.java`. Hệ thống có cơ chế `GlobalExceptionHandler` bắt sẵn `AppException` và `MethodArgumentNotValidException` nên không cần chỉnh sửa thêm ở tầng màng lọc Exception, mã lỗi sẽ tự động được wrap vào `ApiResponse`.
