# Danh sách công việc (Task List)

## 1. Exception Layer (bus-ticket-be)
- [x] Định nghĩa các mã lỗi nghiệp vụ mới trong `ErrorCode.java`.
- [x] Tạo lớp ngoại lệ `AppException.java`.
- [x] Cấu hình xử lý ngoại lệ tập trung trong `GlobalExceptionHandler.java`.

## 2. Entity Layer (bus-ticket-be)
- [x] Tạo/Cập nhật lớp Entity `Route.java`.
- [x] Định nghĩa các thuộc tính: `code`, `name`, `departureStation`, `arrivalStation`, `distanceKm`, `estimatedDurationMinutes`, `active`, `deletedAt`.
- [x] Đảm bảo cấu hình JPA mappings chính xác.

## 3. DTO Layer (bus-ticket-be)
- [x] Tạo `RouteRequest.java` kèm theo đầy đủ các annotation Validation (Regex mã code, khoảng cách, thời gian).
- [x] Tạo `RouteResponse.java` dạng phẳng (flattened fields).

## 4. Repository Layer (bus-ticket-be)
- [x] Tạo/Cập nhật interface `RouteRepository.java`.
- [x] Triển khai kiểm tra mã trùng lặp `existsByCode` và `existsByCodeAndIdNot`.
- [x] Tạo câu truy vấn `searchRoutes` phân trang sử dụng `@EntityGraph` để nạp eager dữ liệu bến xe tối ưu.

## 5. Service Layer (bus-ticket-be)
- [x] Tạo interface `RouteService.java`.
- [x] Triển khai lớp `RouteServiceImpl.java` xử lý tất cả logic ràng buộc:
    - [x] Ràng buộc Regex mã tuyến đường.
    - [x] Ràng buộc trùng lặp mã tuyến đường.
    - [x] Ràng buộc trùng lặp trạm đi và trạm đến.
    - [x] Ràng buộc trạng thái hoạt động của bến xe (`active = true`).
    - [x] Triển khai Soft Delete thay đổi trạng thái kích hoạt và lưu `deletedAt`.

## 6. Controller Layer (bus-ticket-be)
- [x] Tạo `RouteController.java`.
- [x] Định nghĩa các endpoint GET, POST, PUT, PATCH.
- [x] Áp dụng phân quyền `@PreAuthorize` chặt chẽ theo role (ADMIN/STAFF).

## 7. Kiểm thử & Biên dịch
- [x] Biên dịch ứng dụng thành công (`mvn clean compile`).
- [x] Chạy toàn bộ unit/integration tests thành công (`mvn test`).
