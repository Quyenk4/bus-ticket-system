# Kế hoạch Triển khai (Implementation Plan)

## Giai đoạn 1: Cơ sở hạ tầng Backend (Entities & Repositories)
1.  Tạo các Entity `Station`, `PickupPoint`, và `DropoffPoint` kế thừa từ BaseEntity (cho các trường kiểm toán chuẩn như `createdAt`).
2.  Triển khai các trường `active` và `deletedAt` cho khả năng Xóa mềm (soft delete).
3.  Tạo các JPA Repositories cho từng Entity.
4.  Cấu hình các phương thức `@Query` tùy chỉnh hoặc mệnh đề `@Where` của Hibernate để tự động lọc ra các bản ghi đã xóa mềm (`deletedAt IS NOT NULL` hoặc `active = false`).

## Giai đoạn 2: Logic Nghiệp vụ Backend (DTOs & Services)
1.  Định nghĩa các DTO Request và Response, bao gồm các annotation Kiểm tra dữ liệu (Validation) (`@NotBlank`, `@Min`, `@Max` cho tọa độ).
2.  Triển khai `StationService` với các thao tác CRUD, đảm bảo kiểm tra tính duy nhất cho `code`.
3.  Triển khai `PickupPointService` và `DropoffPointService` với logic gắn liền với `stationId`.
4.  Triển khai logic Xóa mềm thay vì sử dụng `repository.delete()`.

## Giai đoạn 3: Backend API & Bảo mật (Controllers)
1.  Công khai các REST endpoint ánh xạ tới `/api/v1/stations`, `/api/v1/pickup-points`, và `/api/v1/dropoff-points`.
2.  Áp dụng các annotation `@PreAuthorize` để thực thi các hạn chế Role:
    *   `hasAnyAuthority('ADMIN', 'STAFF')` cho các request GET.
    *   `hasAuthority('ADMIN')` cho các request POST, PUT, DELETE.
3.  Đảm bảo các response được bọc trong `ApiResponse<T>`.

## Giai đoạn 4: Cơ sở hạ tầng Frontend (API Services)
1.  Tạo `stationApi.js` sử dụng instance Axios đã cấu hình.
2.  Triển khai các phương thức khớp với các REST API endpoint đã định nghĩa.

## Giai đoạn 5: Frontend UI (Components & Pages)
1.  Tạo `StationManagementPage` dưới thư mục `/internal/admin/stations`.
2.  Triển khai Data Table với các tính năng Tìm kiếm/Lọc (search/filter) và Phân trang (pagination).
3.  Triển khai Modal Create/Edit cho Station.
4.  Tạo `StationDetailPage` với các Tab cho Điểm đón và Điểm trả.
5.  Triển khai các Data Table và Modal để Quản lý Điểm (Point management).
6.  Đảm bảo UI tôn trọng thương hiệu "Quyền Chuyên Bán Vé Xe" và sử dụng tiếng Việt.

## Giai đoạn 6: Kiểm thử & Tài liệu hóa (Testing & Documentation)
1.  Chạy các bài kiểm thử Unit/Integration của backend.
2.  Cập nhật Postman Collection.
3.  Thực hiện Blackbox testing.
4.  Hoàn thành tài liệu SDD về tính truy xuất nguồn gốc (traceability) và kết quả kiểm thử.

## Rủi ro (Risks)
*   Vô tình xóa cứng nếu `JpaRepository.delete()` bị sử dụng sai thay vì logic Xóa mềm tùy chỉnh.
*   Dữ liệu không nhất quán nếu tọa độ được cung cấp vượt quá giới hạn hợp lệ.
*   Lỗ hổng bảo mật nếu đường dẫn của các endpoint không được bảo vệ đầy đủ trong cấu hình Spring Security hoặc bảo mật cấp phương thức (method-level security).
