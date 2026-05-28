# BT-BUS-001: Quản lý Xe khách & Sơ đồ Ghế (Bus & Seat Management)

## 1. Yêu cầu nghiệp vụ (Business Request)
Triển khai cấu trúc dữ liệu nền tảng và bộ REST API để Quản lý Xe khách (Bus Management) và tự động tạo sơ đồ ghế (Seat Layout Generation) trong Hệ thống đặt vé xe khách (Bus Ticket System). Xe khách (ví dụ: Xe ghế ngồi 16 chỗ, Xe giường nằm 40 chỗ, Xe limousine 34 phòng) là thực thể cốt lõi phục vụ cho việc lập lịch trình chuyến đi (Trips) và đặt giữ chỗ trực tuyến (Bookings) ở các giai đoạn sau.

## 2. Phạm vi (Scope)
*   **Backend ONLY:**
    *   Tạo các Entity `Bus` và `BusSeat` trong cơ sở dữ liệu với quan hệ một-nhiều `@OneToMany` (không sử dụng `orphanRemoval = true`).
    *   Triển khai cơ chế tự động sinh danh sách ghế (`BusSeatGenerationService`) dựa trên loại xe (`BusType`) và số lượng ghế (`seatCount`) theo đúng quy tắc kỹ thuật của từng loại xe (`SEAT`, `SLEEPER`, `LIMOUSINE`).
    *   Tích hợp xử lý Exception và các mã lỗi nghiệp vụ tập trung (`BUS_NOT_FOUND`, `DUPLICATE_BUS_CODE`, `DUPLICATE_LICENSE_PLATE`, `BUS_HAS_TRIPS`, `BUS_CODE_INVALID`).
    *   Xây dựng hệ thống REST API đầy đủ dưới endpoint `/api/v1/buses` với DTO Request/Response dạng phẳng (Flattened DTOs), bổ sung các trường nhãn hiển thị tiếng Việt (`busTypeLabel`, `seatTypeLabel`) ở DTO layer.
    *   Thiết lập ràng buộc cơ sở dữ liệu duy nhất (Unique Constraint) cho tổ hợp `(bus_id, seat_number)` trên bảng `bus_seats`.
    *   Áp dụng phương án tái tạo sơ đồ ghế an toàn (Proposal 2): Cho phép tái tạo sơ đồ ghế khi cập nhật `busType` hoặc `seatCount` nếu xe chưa có chuyến đi nào (`Trip`); từ chối cập nhật và trả về lỗi nếu xe đã có chuyến đi liên kết.
    *   Triển khai cơ chế Xóa mềm (Soft Delete) đồng bộ: Khi chuyển trạng thái hoạt động của xe (`active = false`), hệ thống tự động cập nhật mốc thời gian xóa `deletedAt` cho cả xe và toàn bộ các ghế thuộc về xe đó.
    *   Áp dụng phân quyền chặt chẽ trên REST Controller (`ADMIN`: toàn quyền CRUD; `STAFF`: chỉ có quyền xem GET; `DRIVER` / `CUSTOMER`: bị chặn hoàn toàn HTTP 403 Forbidden).

## 3. Ngoài phạm vi (Out of Scope)
*   Triển khai giao diện người dùng (Frontend Web/App) cho module Xe khách.
*   Quản lý lịch trình cụ thể của các chuyến xe (Trips) hay thao tác mua/giữ vé thực tế (Bookings/TripSeats).

## 4. Tiêu chí nghiệm thu (Acceptance Criteria)
*   [x] Bảng `buses` và `bus_seats` được thiết kế đúng thực thể JPA và các mối quan hệ.
*   [x] Khóa duy nhất tổ hợp `(bus_id, seat_number)` được thiết lập chuẩn trên bảng `bus_seats`.
*   [x] Cơ chế sinh sơ đồ ghế tự động hoạt động chính xác cho cả 3 cấu hình xe:
    *   `SEAT`: 1 tầng, ký hiệu `A01`, `A02`... loại ghế `NORMAL`, tính toán chính xác hàng/cột (4 cột).
    *   `SLEEPER`: 2 tầng, ký hiệu `A01` (tầng 1) và `B01` (tầng 2)... loại giường `BED`, chia đều số ghế cho 2 tầng (3 cột).
    *   `LIMOUSINE`: 2 tầng, ký hiệu `L1-01` (tầng 1) và `L2-01` (tầng 2)... loại phòng VIP `VIP`, chia đều số ghế cho 2 tầng (2 cột).
*   [x] Chặn cập nhật loại xe hoặc số lượng ghế nếu xe đã được liên kết với bất kỳ chuyến đi nào (`TripRepository.existsByBusId(id) == true`).
*   [x] Khi xóa mềm một xe (`active = false`), toàn bộ ghế thuộc xe đó cũng phải chuyển trạng thái `active = false` và cập nhật mốc thời gian `deletedAt` đồng bộ.
*   [x] Validate regex mã xe khách `^[A-Z0-9-]+$` hoạt động chuẩn tại DTO và Service.
*   [x] Lớp hiển thị nhãn dịch tiếng Việt phẳng (`busTypeLabel`, `seatTypeLabel`) hoạt động chính xác tại response DTO và không được lưu vào database.
*   [x] Phân quyền dựa trên Role (RBAC) được áp dụng chuẩn xác trên Controller thông qua `@PreAuthorize` và hoạt động đồng bộ với cấu hình bảo mật JWT hiện có.
*   [x] Toàn bộ mã nguồn biên dịch thành công và vượt qua các bài kiểm tra tự động.
