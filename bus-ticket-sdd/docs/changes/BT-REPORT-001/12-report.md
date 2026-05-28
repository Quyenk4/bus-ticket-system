# 12-report.md: Báo cáo Tổng kết Hoàn thành BT-REPORT-001

## 1. Kết quả Đạt được
Phân hệ **Báo cáo & Thống kê (Backend Report & Statistics)** cho ticket **BT-REPORT-001** đã được triển khai hoàn chỉnh và thành công tốt đẹp:
- **Tạo mới 1 enum** định nghĩa kiểu phân nhóm báo cáo doanh thu (`ReportGroupBy.java`).
- **Tạo mới 8 DTOs** đại diện cho các mô hình phản hồi báo cáo và thống kê dashboard.
- **Bổ sung các truy vấn tối ưu** vào 4 repositories (`PaymentRepository`, `BookingRepository`, `TicketRepository`, và `TripRepository`) sử dụng JPQL DTO/Object Projection và Eager Fetching để triệt tiêu lỗi N+1 và giảm thiểu tải bộ nhớ hệ thống.
- **Triển khai ReportService/ReportServiceImpl** đầy đủ nghiệp vụ: chuẩn hóa khoảng ngày (00:00:00 - 23:59:59.999999999), bảo toàn kiểu BigDecimal cho tiền tệ, thực hiện tính toán Occupancy Rate, Check-in Rate chính xác an toàn (chống chia cho 0 và làm tròn 2 chữ số thập phân), và cài đặt thuật toán sắp xếp Top Routes chuẩn thứ tự ưu tiên.
- **Triển khai REST API trong ReportController** bảo mật tuyệt đối bằng JWT & RBAC (chỉ ADMIN và STAFF có quyền gọi).
- **Phát triển bộ ca kiểm thử tự động** tích hợp `ReportControllerTests.java` xác minh tất cả các chức năng hoạt động hoàn hảo.

## 2. Thống kê số lượng thay đổi
- **Số tệp tạo mới**: 12 tệp (bao gồm cả mã nguồn và tệp test).
- **Số tệp chỉnh sửa**: 5 tệp (bao gồm ErrorCode và 4 Repositories).
- **Kết quả build & test**: Đạt 100% tỷ lệ biên dịch thành công và vượt qua toàn bộ các ca kiểm thử tích hợp (mvn clean compile test).
- **Phát sinh**: Không có lỗi hồi quy (regression) nào ảnh hưởng đến các phân hệ khác.
