# BT-ROUTE-001: Quản lý Tuyến đường (Route Management)

## 1. Yêu cầu nghiệp vụ (Business Request)
Triển khai cấu trúc dữ liệu nền tảng và REST API để Quản lý Tuyến đường (Route Management) trong Hệ thống đặt vé xe khách (Bus Ticket System). Các tuyến đường (ví dụ: TP.HCM -> Đà Lạt, TP.HCM -> Nha Trang) là thực thể trung tâm liên kết giữa các bến xe khởi hành và kết thúc, là nền tảng để triển khai lịch trình chuyến xe (Trips), xe khách (Buses), và quản lý đặt vé (Bookings) ở các giai đoạn sau.

## 2. Phạm vi (Scope)
*   **Backend ONLY:**
    *   Tạo Entity `Route` liên kết với `Station` (khởi hành và kết thúc) hỗ trợ cơ chế Soft Delete.
    *   Xây dựng hệ thống Exception nghiệp vụ tùy chỉnh (`AppException`, `ErrorCode`).
    *   Triển khai DTO Request/Response dạng phẳng (Flattened DTOs).
    *   Triển khai Repository sử dụng `@EntityGraph` để tránh lỗi phân trang trong bộ nhớ.
    *   Xây dựng Service/Controller thực thi đầy đủ các ràng buộc nghiệp vụ (Active Stations, trạm đi/đến khác nhau, code regex `^[A-Z0-9-]+$`, tính duy nhất của mã code).
    *   Triển khai Phân quyền dựa trên Role (ADMIN: toàn quyền CRUD; STAFF: chỉ xem GET; DRIVER/CUSTOMER: bị từ chối).

## 3. Ngoài phạm vi (Out of Scope)
*   Triển khai giao diện người dùng (Frontend Web/App) cho module Tuyến đường.
*   Quản lý chuyến xe (Trips), xe khách (Buses), vé (Bookings).
*   Tích hợp bản đồ trực quan Google Maps trên API.

## 4. Tiêu chí nghiệm thu (Acceptance Criteria)
*   [x] Cơ sở dữ liệu và Entity `Route` được cấu hình đầy đủ mối quan hệ `ManyToOne` đến `Station`.
*   [x] Cơ chế Soft Delete hoạt động chính xác thông qua trường `active` và `deletedAt`.
*   [x] Tích hợp xử lý Exception và ErrorCode nghiệp vụ tùy chỉnh, trả về `ApiResponse<T>` đồng bộ.
*   [x] Phân trang (Pagination) hoạt động tối ưu bằng `@EntityGraph` trên repository, không xảy ra cảnh báo HHH000104 của Hibernate.
*   [x] Validate regex mã tuyến đường `^[A-Z0-9-]+$` hoạt động chính xác.
*   [x] Chặn không cho phép tạo/cập nhật tuyến đường nếu bến xe khởi hành hoặc kết thúc đang tạm ngưng hoạt động (`active = false`).
*   [x] Chặn không cho phép tạo/cập nhật tuyến đường có trạm khởi hành trùng trạm kết thúc.
*   [x] Phân quyền Role-based Access Control (RBAC) được áp dụng chặt chẽ trên Controller.
