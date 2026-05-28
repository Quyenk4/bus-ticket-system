# 11-traceability.md: Ma trận Truy vết Yêu cầu BT-REPORT-001

Dưới đây là ma trận truy vết từ yêu cầu nghiệp vụ (Business Requirements) tới các lớp mã nguồn triển khai và ca kiểm thử tương ứng:

| Mã yêu cầu | Mô tả nghiệp vụ | Thành phần triển khai (Code Class) | Ca kiểm thử xác minh (Test Case) |
|---|---|---|---|
| REQ-REP-01 | Phân quyền RBAC (ADMIN/STAFF được xem, DRIVER/CUSTOMER bị chặn) | `ReportController.java` | TC-REP-001, TC-REP-002, TC-REP-003, TC-REP-004 |
| REQ-REP-02 | Thống kê Dashboard (doanh thu, bookings, tickets, trips) | `ReportServiceImpl.getDashboard()`, `DashboardReportResponse.java` | TC-REP-001, TC-REP-002, TC-REP-008 |
| REQ-REP-03 | Báo cáo doanh thu (DAILY, MONTHLY, ROUTE) | `ReportServiceImpl.getRevenueReport()`, `PaymentRepository.sumRevenueGroupByRouteBetween` | TC-REP-006, TC-REP-008 |
| REQ-REP-04 | Báo cáo vận hành chuyến xe (trạng thái, occupancyRate) | `ReportServiceImpl.getTripReport()`, `TripRepository.findTripReportItemsBetween` | TC-REP-008 |
| REQ-REP-05 | Báo cáo vé xe và soát vé (tỉ lệ check-in chính xác) | `ReportServiceImpl.getTicketReport()`, `TicketRepository.countCheckedInTicketsBetween` | TC-REP-009 |
| REQ-REP-06 | Báo cáo tuyến đường hàng đầu (Top Routes, limit và thứ tự sắp xếp) | `ReportServiceImpl.getTopRoutes()`, `TicketRepository.countTicketsSoldGroupByRouteBetween` | TC-REP-007 |
| REQ-REP-07 | Kiểm tra tính hợp lệ khoảng ngày (dateFrom > dateTo) | `ReportServiceImpl.validateDateRange()`, `ErrorCode.INVALID_REPORT_DATE_RANGE` | TC-REP-005 |
