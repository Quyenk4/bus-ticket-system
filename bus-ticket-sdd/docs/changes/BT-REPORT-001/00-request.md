# 00-request.md: Yêu cầu Nghiệp vụ BT-REPORT-001

## 1. Yêu cầu Nghiệp vụ
Xây dựng phân hệ Báo cáo & Thống kê backend cho Internal Admin Dashboard của hệ thống bán vé xe khách:
- Cho phép ADMIN và STAFF truy cập thông tin tổng quan, doanh thu, tình hình vận hành chuyến xe, tình hình vé/check-in, và các tuyến đường hoạt động hàng đầu.
- **Ràng buộc phân quyền (RBAC)**: Chỉ cho phép tài khoản có vai trò `ADMIN` hoặc `STAFF` truy cập. Các tài khoản có vai trò `DRIVER` hoặc `CUSTOMER` hoàn toàn bị từ chối truy cập (403 Forbidden).

## 2. Định nghĩa Công thức và Quy tắc Tính toán
- **Doanh thu (Revenue)**: Chỉ tính toán từ các giao dịch thanh toán thành công (`Payment.status = SUCCESS`). Hoàn toàn bỏ qua các trạng thái `PENDING`, `FAILED`, `CANCELLED` hoặc các booking chưa thanh toán.
- **Số lượng vé đã bán (Tickets Sold)**: Chỉ đếm các vé ở trạng thái `ISSUED` hoặc `CHECKED_IN`. Loại trừ vé `CANCELLED`.
- **Số lượng Check-in**: Chỉ đếm các vé ở trạng thái `CHECKED_IN`.
- **Tỉ lệ Check-in (Check-in Rate)**: 
  `checkInRate = checkedInTickets / (issuedTickets + checkedInTickets) * 100`
  (Không bao gồm các vé `CANCELLED` ở mẫu số). Làm tròn đến 2 chữ số thập phân.
- **Chuyến xe hôm nay (Today Trips)**: Đếm các chuyến xe có `departureTime` trong ngày hôm nay.
- **Chuyến xe hoàn thành hôm nay (Completed Trips Today)**: Đếm các chuyến xe có status `COMPLETED` và `departureTime` trong ngày hôm nay.
- **Tỉ lệ lấp đầy (Occupancy Rate)**:
  `occupancyRate = bookedSeats / totalSeats * 100`
  (Nếu `totalSeats = 0`, tỉ lệ lấp đầy mặc định là `0.0`). Làm tròn đến 2 chữ số thập phân.
- **Chuyến xe hoạt động (Active Trips)**: Các chuyến xe ở trạng thái `SCHEDULED`, `BOARDING`, hoặc `RUNNING`.
- **Doanh thu tháng này (This Month Revenue)**: Tổng số tiền thanh toán thành công (`Payment.status = SUCCESS`) có ngày thanh toán (`paidAt`) trong tháng hiện tại.

## 3. Quy tắc Ngày mặc định và Validation
- Nếu không truyền tham số `dateFrom` và `dateTo`:
  - API Dashboard: sử dụng ngày hiện tại và tháng hiện tại.
  - Các API báo cáo: mặc định là từ ngày 1 đến ngày cuối cùng của tháng hiện tại.
- Nếu `dateFrom` lớn hơn `dateTo`: ném ra mã lỗi `INVALID_REPORT_DATE_RANGE` ("Ngày bắt đầu không được lớn hơn ngày kết thúc") với HTTP status `400 Bad Request`.
- Nếu tham số `groupBy` không hợp lệ: ném ra mã lỗi `INVALID_REPORT_GROUP_BY` ("Kiểu nhóm báo cáo không hợp lệ") với HTTP status `400 Bad Request`.
- Nếu tham số `limit` cho báo cáo tuyến đường hàng đầu nhỏ hơn hoặc bằng 0: mặc định là 5.
