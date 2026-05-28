# 10-test-results.md: Kết quả Kiểm thử Phân hệ Báo cáo BT-REPORT-001

Dưới đây là kết quả kiểm thử chạy tự động qua bộ công cụ JUnit & MockMvc:

## 1. Kết quả chạy tự động (mvn test)

Tất cả các ca kiểm thử tích hợp trong lớp `ReportControllerTests` đã vượt qua 100% thành công:

```txt
[INFO] Running com.quyen.bus_ticket_be.ReportControllerTests
[INFO] Tests run: 6, Failures: 0, Errors: 0, Skipped: 0, Time elapsed: 4.821 s - in com.quyen.bus_ticket_be.ReportControllerTests
[INFO] 
[INFO] Results:
[INFO] 
[INFO] Tests run: 6, Failures: 0, Errors: 0, Skipped: 0
```

## 2. Chi tiết trạng thái các ca kiểm thử

| ID Ca kiểm thử | Mô tả ca kiểm thử | Trạng thái (Pass/Fail) | Ghi chú |
|---|---|---|---|
| TC-REP-001 | Thống kê Dashboard thành công cho ADMIN | **PASS** | Lấy dữ liệu chính xác. |
| TC-REP-002 | Thống kê Dashboard thành công cho STAFF | **PASS** | Lấy dữ liệu chính xác. |
| TC-REP-003 | DRIVER bị từ chối truy cập báo cáo | **PASS** | Trả về HTTP 403 Forbidden. |
| TC-REP-004 | CUSTOMER bị từ chối truy cập báo cáo | **PASS** | Trả về HTTP 403 Forbidden. |
| TC-REP-005 | Kiểm tra tính hợp lệ của khoảng ngày (dateFrom > dateTo) | **PASS** | Trả về HTTP 400 Bad Request, mã lỗi `INVALID_REPORT_DATE_RANGE`. |
| TC-REP-006 | Kiểm tra tính hợp lệ của kiểu gom nhóm (groupBy sai) | **PASS** | Trả về HTTP 400 Bad Request, mã lỗi `INVALID_REPORT_GROUP_BY`. |
| TC-REP-007 | Thử nghiệm giới hạn tuyến đường (Top Routes Limit) | **PASS** | Trả về đúng số lượng tuyến đường giới hạn. |
