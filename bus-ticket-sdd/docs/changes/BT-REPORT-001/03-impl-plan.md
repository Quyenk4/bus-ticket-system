# 03-impl-plan.md: Kế hoạch Triển khai Chi tiết BT-REPORT-001

## 1. Domain & Enums Layer
- Định nghĩa enum `ReportGroupBy` với ba giá trị `DAILY`, `MONTHLY`, và `ROUTE` để hỗ trợ phân nhóm doanh thu.

## 2. Exception Layer
- Thêm hai mã lỗi mới `INVALID_REPORT_DATE_RANGE` và `INVALID_REPORT_GROUP_BY` vào enum `ErrorCode` cùng thông điệp tiếng Việt tương ứng.

## 3. DTO Response Layer
- Xây dựng 8 lớp DTO phản hồi chứa đầy đủ các thuộc tính theo đặc tả.
- Sử dụng `@JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")` cho các trường `LocalDateTime` để đảm bảo định dạng nhất quán ở phía client.

## 4. Repository Layer
- Bổ sung các truy vấn tùy chỉnh tối ưu bằng JPQL vào `PaymentRepository`, `BookingRepository`, `TicketRepository`, và `TripRepository`.
- Áp dụng các kỹ thuật `@Query` và projection (`Object[]`) để tránh lỗi N+1 và giảm thiểu tải bộ nhớ (không tải toàn bộ Entity khi chỉ cần đếm hoặc tính tổng).

## 5. Service Layer
- Tạo interface `ReportService` và triển khai `ReportServiceImpl`.
- Thực hiện chuẩn hóa khoảng ngày (00:00:00 cho `dateFrom` và 23:59:59.999999999 cho `dateTo`) qua các hàm bổ trợ dùng chung.
- Thực hiện tính toán các tỉ lệ an toàn (Occupancy Rate, Check-in Rate), xử lý chia cho 0, làm tròn 2 chữ số thập phân.
- Triển khai thuật toán sắp xếp Top Routes:
  1. `ticketsSold` giảm dần
  2. `revenue` giảm dần
  3. `routeName` tăng dần theo bảng chữ cái.

## 6. Controller Layer
- Triển khai `ReportController` ánh xạ các API, thực hiện phân quyền `ADMIN` và `STAFF`.
- Bọc toàn bộ các phản hồi trong phong bì chuẩn `ApiResponse.success(...)`.
- Khởi tạo bộ gom bắt và chuyển đổi an toàn đối với tham số `groupBy` từ String sang Enum, ném ra lỗi `INVALID_REPORT_GROUP_BY` nếu đầu vào không khớp.
