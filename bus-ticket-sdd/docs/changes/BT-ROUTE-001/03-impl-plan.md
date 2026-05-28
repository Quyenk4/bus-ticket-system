# Kế hoạch Triển khai (Implementation Plan)

## Giai đoạn 1: Lớp Exception tùy chỉnh (Exception Layer)
1.  Định nghĩa `ErrorCode` chứa các mã lỗi nghiệp vụ liên quan đến Tuyến đường và Bến xe.
2.  Tạo lớp `AppException` kế thừa từ `RuntimeException` để ném ngoại lệ nghiệp vụ.
3.  Cấu hình `@ExceptionHandler(AppException.class)` trong `GlobalExceptionHandler` để xử lý tập trung và trả về lỗi chuẩn hóa `ApiResponse.error(message)`.

## Giai đoạn 2: Lớp Entity & DTO (Entity & DTO Layer)
1.  Cấu hình Entity `Route` kế thừa hoặc chứa các thông số chuẩn, sử dụng các annotation JPA để tạo bảng `routes` có các quan hệ `ManyToOne` đến `Station`.
2.  Triển khai trường `active` và `deletedAt` cho khả năng Xóa mềm (Soft Delete).
3.  Tạo `RouteRequest` chứa các annotation Validation: `@NotBlank`, `@Pattern(regexp = "^[A-Z0-9-]+$")`, `@NotNull`, `@Min`, `@DecimalMin`.
4.  Tạo `RouteResponse` phẳng hóa (flattened) chứa các thông tin như `departureStationId`, `departureStationName`, `arrivalStationId`, `arrivalStationName`.

## Giai đoạn 3: Lớp Repository (Repository Layer)
1.  Tạo `RouteRepository` kế thừa `JpaRepository`.
2.  Triển khai phương thức kiểm tra tính duy nhất của mã tuyến đường (`existsByCode` và `existsByCodeAndIdNot`).
3.  Triển khai phương thức tìm kiếm nâng cao `@Query` kết hợp `@EntityGraph(attributePaths = {"departureStation", "arrivalStation"})` nhằm nạp eager các liên kết bến xe và tránh lỗi phân trang trên bộ nhớ.

## Giai đoạn 4: Lớp Nghiệp vụ (Service Layer)
1.  Triển khai interface `RouteService` và lớp `RouteServiceImpl`.
2.  Tại phương thức `createRoute` và `updateRoute`:
    *   Validate mã tuyến đường theo regex.
    *   Kiểm tra tính duy nhất của code.
    *   Kiểm tra sự tồn tại của bến xe đi và đến.
    *   Kiểm tra bến xe đi và đến phải khác nhau.
    *   Chặn không cho phép tạo/sửa nếu bến xe có trạng thái `active = false` (ném ngoại lệ `STATION_INACTIVE`).
3.  Tại phương thức `changeStatus` (Soft Delete):
    *   Cập nhật `active = :active`.
    *   Thiết lập `deletedAt = LocalDateTime.now()` nếu active bằng `false` hoặc `null` nếu active bằng `true`.

## Giai đoạn 5: Lớp REST Controller (Controller Layer)
1.  Tạo `RouteController` ánh xạ `/api/v1/routes`.
2.  Áp dụng `@PreAuthorize` để phân quyền chặt chẽ:
    *   `hasAnyAuthority('ADMIN', 'STAFF')` cho các endpoint `GET`.
    *   `hasAuthority('ADMIN')` cho các endpoint `POST`, `PUT`, `PATCH`.
3.  Đảm bảo tất cả các response trả về kiểu dữ liệu `ApiResponse<T>`.

## Rủi ro và Giải pháp (Risks & Mitigations)
*   **Cảnh báo phân trang Hibernate (HHH000104)**: Đã được khắc phục triệt để bằng cách loại bỏ hoàn toàn `JOIN FETCH` trong JPQL có phân trang, thay thế bằng giải pháp `@EntityGraph`.
*   **Trạng thái Bến xe tạm ngưng**: Đảm bảo nghiệp vụ chặt chẽ khi kiểm tra `active = false` của bến xe trước khi cho phép tạo/cập nhật tuyến đường nhằm tránh lỗi lập lịch chuyến xe trên bến xe không hoạt động.
