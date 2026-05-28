# 📋 Task List - BT-P2-ADMIN-CANCEL-RELEASE-SEAT
## Danh sách tiến độ hoàn thành các tác vụ

*   [x] Tiêm phụ thuộc `TripSeatRepository` vào `TicketServiceImpl.java`.
*   [x] Nâng cấp logic hủy vé `cancelTicket` hỗ trợ giải phóng trạng thái ghế `TripSeat` thành `AVAILABLE`.
*   [x] Tích hợp chốt chặn an toàn: Từ chối hủy vé của các chuyến đi có trạng thái `COMPLETED`.
*   [x] Tích hợp logic tự động tính toán lại trạng thái Booking (`CANCELLED` hoặc `PARTIALLY_CANCELLED`).
*   [x] Cập nhật mock `tripSeatRepository` trong `TicketServiceTest.java`.
*   [x] Viết thêm 2 ca kiểm thử mới bao phủ các lỗi chặn hành trình đã kết thúc và phân loại trạng thái hủy một phần.
*   [x] Thực thi thành công toàn bộ suite test Backend qua lệnh `mvn clean test` (79/79 test passed).
