# 05-review-checklist.md: Danh sách Đánh giá Mã nguồn (Review) BT-REPORT-001

## 1. SQL & Performance Review
- [x] **Tránh truy vấn N+1**: Tất cả các báo cáo chuyến xe đều tải thông tin Trip kết hợp Fetch Join `route` và `bus` trong một lần truy vấn duy nhất.
- [x] **Tránh nạp toàn bộ thực thể (Entity) vào bộ nhớ**: Sử dụng JPQL Object Projections để chỉ kéo các trường dữ liệu cần thiết từ cơ sở dữ liệu khi đếm hoặc gom nhóm (ví dụ: `PaymentRepository.findSuccessPaymentsProjectionBetween`).
- [x] **Indexed Queries**: Sử dụng các cột có chỉ mục (Index) như `createdAt`, `paidAt`, `departureTime` trong điều kiện WHERE để tối ưu hiệu năng cơ sở dữ liệu.

## 2. Business Rules & Accuracy Review
- [x] **Doanh thu chính xác**: Đảm bảo doanh thu chỉ được tính từ trạng thái `SUCCESS` của Payment. Bỏ qua hoàn toàn các trạng thái thất bại hay hủy.
- [x] **Occupancy Rate**: Kiểm tra mẫu số trước khi thực hiện phép chia. Tránh lỗi Divide-by-Zero bằng cách đặt `occupancyRate = 0` nếu `totalSeats = 0`.
- [x] **Check-in Rate**: Công thức sử dụng chính xác `checkedIn / (issued + checkedIn)`, hoàn toàn loại bỏ vé ở trạng thái `CANCELLED`.
- [x] **Làm tròn số số thập phân**: Đảm bảo tất cả các tỉ lệ (Occupancy Rate, Check-in Rate) được làm tròn chính xác 2 chữ số sau dấu phẩy thông qua hàm `roundTo2Decimals`.

## 3. Security & Validation Review
- [x] **Phân quyền RBAC**: Tất cả 5 endpoints báo cáo đều được cài đặt `@PreAuthorize("hasAnyAuthority('ADMIN', 'STAFF')")`. Không cho phép `DRIVER` hay `CUSTOMER` truy cập.
- [x] **Kiểm tra tham số ngày**: Đảm bảo ném lỗi `INVALID_REPORT_DATE_RANGE` khi `dateFrom > dateTo`.
- [x] **Kiểm tra gom nhóm**: Đảm bảo ném lỗi `INVALID_REPORT_GROUP_BY` khi chuỗi `groupBy` không khớp với các kiểu phân nhóm hỗ trợ.
