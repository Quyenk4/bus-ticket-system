# 08-blackbox-testcases.md: Ca Kiểm thử Hộp đen BT-REPORT-001

Dưới đây là danh sách các ca kiểm thử hộp đen (Black-box Test Cases) xác minh API:

| ID Ca kiểm thử | API Endpoint / Hành động | Tham số đầu vào | Vai trò người dùng | Kết quả mong đợi (Expected Output) |
|---|---|---|---|---|
| TC-REP-001 | GET `/api/v1/reports/dashboard` | Không có | ADMIN | HTTP 200, trả về đầy đủ các trường thống kê hôm nay và tháng này, trạng thái "success". |
| TC-REP-002 | GET `/api/v1/reports/dashboard` | Không có | STAFF | HTTP 200, trả về đầy đủ các trường thống kê hôm nay và tháng này, trạng thái "success". |
| TC-REP-003 | GET `/api/v1/reports/dashboard` | Không có | DRIVER | HTTP 403 Forbidden, từ chối truy cập. |
| TC-REP-004 | GET `/api/v1/reports/dashboard` | Không có | CUSTOMER | HTTP 403 Forbidden, từ chối truy cập. |
| TC-REP-005 | GET `/api/v1/reports/tickets` | `dateFrom=2026-05-15`, `dateTo=2026-05-01` | ADMIN | HTTP 400 Bad Request, thông báo lỗi "Ngày bắt đầu không được lớn hơn ngày kết thúc". |
| TC-REP-006 | GET `/api/v1/reports/revenue` | `groupBy=INVALID` | ADMIN | HTTP 400 Bad Request, thông báo lỗi "Kiểu nhóm báo cáo không hợp lệ". |
| TC-REP-007 | GET `/api/v1/reports/top-routes` | `limit=2` | ADMIN | HTTP 200, danh sách `items` chứa tối đa 2 tuyến đường hàng đầu. |
| TC-REP-008 | GET `/api/v1/reports/revenue` | `groupBy=DAILY` | ADMIN | HTTP 200, các item được gom nhóm và sắp xếp theo ngày tăng dần. Doanh thu loại trừ các thanh toán không thành công. |
| TC-REP-009 | GET `/api/v1/reports/tickets` | Không có | ADMIN | HTTP 200, tỉ lệ soát vé `checkInRate` được tính toán chuẩn xác và loại trừ các vé đã hủy `CANCELLED`. |
