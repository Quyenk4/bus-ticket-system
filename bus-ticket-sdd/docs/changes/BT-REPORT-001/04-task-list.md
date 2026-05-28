# 04-task-list.md: Danh sách Nhiệm vụ Phát triển BT-REPORT-001

## 1. Thiết lập Enums và Error Codes
- [x] Tạo enum `ReportGroupBy` (`DAILY`, `MONTHLY`, `ROUTE`).
- [x] Thêm các lỗi `INVALID_REPORT_DATE_RANGE` và `INVALID_REPORT_GROUP_BY` vào `ErrorCode.java`.

## 2. Bổ sung Repository Queries
- [x] Thêm các truy vấn doanh thu tổng và phân nhóm vào `PaymentRepository.java`.
- [x] Thêm truy vấn đếm booking vào `BookingRepository.java`.
- [x] Thêm truy vấn đếm vé, check-in, và đếm vé theo tuyến đường vào `TicketRepository.java`.
- [x] Thêm truy vấn đếm chuyến xe và nạp thông tin chuyến xe tối ưu vào `TripRepository.java`.

## 3. Tạo lập DTO Responses
- [x] Tạo `DashboardReportResponse.java` DTO.
- [x] Tạo `RevenueReportItem.java` và `RevenueReportResponse.java` DTO.
- [x] Tạo `TripReportItem.java` và `TripReportResponse.java` DTO.
- [x] Tạo `TicketReportResponse.java` DTO.
- [x] Tạo `TopRouteReportItem.java` và `TopRouteReportResponse.java` DTO.

## 4. Xây dựng Service Layer
- [x] Tạo interface `ReportService.java`.
- [x] Triển khai `ReportServiceImpl.java` cùng tất cả logic nghiệp vụ, chuẩn hóa ngày giờ, và sắp xếp top routes.

## 5. Xây dựng Controller REST Endpoints
- [x] Tạo `ReportController.java` cấu hình RBAC (`ADMIN`/`STAFF`), bọc ApiResponse.

## 6. Viết Test và Xác minh
- [x] Tạo tệp kiểm thử tích hợp `ReportControllerTests.java` xác minh phân quyền, validation, và tính toán logic báo cáo.
- [ ] Chạy lệnh `mvn clean compile` để đảm bảo hệ thống dịch sạch lỗi.
- [ ] Chạy lệnh `mvn test` để xác minh tất cả các ca kiểm thử hoạt động bình thường.
