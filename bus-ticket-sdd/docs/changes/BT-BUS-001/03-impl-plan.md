# Kế hoạch triển khai (Implementation Plan)

## 1. Tầng Entity
*   **Thực thể `Bus`**: Cập nhật với cấu trúc `id`, `code`, `name`, `licensePlate`, `busType`, `seatCount`, `active`, `deletedAt`, `createdAt`, `updatedAt`. Khai báo quan hệ `@OneToMany(mappedBy = "bus", cascade = CascadeType.ALL, fetch = FetchType.LAZY)` (không có `orphanRemoval = true`).
*   **Thực thể `BusSeat`**: Tạo mới với cấu trúc `id`, `bus`, `seatNumber`, `floorNo`, `rowIndex`, `columnIndex`, `seatType`, `active`, `deletedAt`, `createdAt`, `updatedAt`. Cấu hình UniqueConstraint cho cặp `bus_id` và `seat_number`.

## 2. Tầng DTO
*   **`BusRequest`**: Tạo DTO cho đầu vào, chứa các validation rules (NotNull, Pattern `^[A-Z0-9-]+$`).
*   **`BusResponse`**: DTO trả về thông tin Bus. Bổ sung trường `busTypeLabel` (response-only).
*   **`BusSeatResponse`**: DTO trả về thông tin BusSeat. Bổ sung trường `seatTypeLabel` (response-only).

## 3. Tầng Repository
*   **`BusRepository`**: Implement JpaRepository. Thêm các method tìm kiếm theo mã, biển số (hỗ trợ kiểm tra trùng lặp). Thêm các query tìm kiếm phân trang có điều kiện active và hỗ trợ soft-delete (deletedAt is null).
*   **`BusSeatRepository`**: Tìm danh sách ghế theo `bus_id` (chưa bị xóa mềm).

## 4. Tầng Exception
*   Cập nhật `ErrorCode` thêm các mã lỗi: `BUS_NOT_FOUND`, `DUPLICATE_BUS_CODE`, `DUPLICATE_LICENSE_PLATE`, `BUS_HAS_TRIPS`, `BUS_CODE_INVALID`.

## 5. Tầng Service
*   **`BusSeatGenerationService`**: Service chuyên biệt phục vụ logic sinh sơ đồ ghế theo từng loại xe (SEAT, SLEEPER, LIMOUSINE).
*   **`BusService`**: Triển khai logic CRUD xe khách, phối hợp với `BusSeatGenerationService` để sinh sơ đồ ghế khi tạo mới. Xử lý xóa cứng ghế cũ và sinh lại ghế mới khi update cấu hình xe (nếu xe chưa có Trip). Xử lý lan truyền soft-delete từ Bus sang BusSeat.

## 6. Tầng Controller
*   **`BusController`**: Khai báo API `/api/v1/buses`. 
*   Bảo mật bằng `@PreAuthorize("hasAuthority('ADMIN')")` cho các thao tác POST, PUT, PATCH.
*   Bảo mật bằng `@PreAuthorize("hasAnyAuthority('ADMIN', 'STAFF')")` cho GET danh sách và chi tiết.
