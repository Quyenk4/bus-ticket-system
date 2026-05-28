# 07-test-plan.md: Kế hoạch Kiểm thử Phân hệ Báo cáo BT-REPORT-001

## 1. Mục tiêu Kiểm thử
Xác minh tính chính xác của các API thống kê báo cáo backend cả về mặt bảo mật (RBAC), tính hợp lệ của tham số đầu vào (Validation) và độ chính xác của các thuật toán gom nhóm/tính toán tỉ lệ.

## 2. Phạm vi Kiểm thử (Testing Scope)
- **Kiểm thử Bảo mật (RBAC)**:
  - ADMIN/STAFF có thể gọi thành công các API báo cáo.
  - DRIVER/CUSTOMER bị chặn và nhận mã lỗi 403 Forbidden.
- **Kiểm thử Validation**:
  - `dateFrom > dateTo` -> lỗi 400 Bad Request, mã lỗi `INVALID_REPORT_DATE_RANGE`.
  - `groupBy` không hợp lệ -> lỗi 400 Bad Request, mã lỗi `INVALID_REPORT_GROUP_BY`.
- **Kiểm thử Doanh thu**:
  - Doanh thu chỉ được tính từ các Payment có trạng thái `SUCCESS`. Loại bỏ hoàn toàn các thanh toán `FAILED` hay `CANCELLED`.
- **Kiểm thử Vận hành & Tỉ lệ lấp đầy**:
  - Đảm bảo tỉ lệ lấp đầy (Occupancy Rate) được tính toán đúng và không xảy ra lỗi chia cho 0 khi không có ghế hoặc không có chuyến đi.
- **Kiểm thử Soát vé & Tỉ lệ check-in**:
  - Đảm bảo tỉ lệ check-in tính đúng theo công thức `checkedIn / (issued + checkedIn)`, không bao gồm vé đã hủy `CANCELLED`.
- **Kiểm thử Tuyến đường hàng đầu (Top Routes)**:
  - Tuyến đường hàng đầu được sắp xếp chính xác theo thứ tự ưu tiên:
    1. ticketsSold DESC (giảm dần)
    2. revenue DESC (giảm dần)
    3. routeName ASC (tăng dần bảng chữ cái).
  - Tham số `limit` hoạt động chuẩn xác (ví dụ: limit = 2 chỉ trả về tối đa 2 phần tử).

## 3. Chiến lược chạy Test
Sử dụng kiểm thử tích hợp tự động (Spring Boot integration tests with MockMvc) trong lớp `ReportControllerTests.java` để giả lập các yêu cầu REST API và kiểm tra JSON kết quả.
Chạy trực tiếp qua lệnh Maven: `mvn test`.
