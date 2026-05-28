# 04-task-list.md: Danh sách tác vụ triển khai BT-CHECKIN-001

Bảng theo dõi tiến độ các tác vụ thiết kế và xây dựng phân hệ Soát vé QR Code:

| ID | Danh mục tác vụ | File nguồn ảnh hưởng | Trạng thái |
| :--- | :--- | :--- | :--- |
| T01 | Khởi tạo Enum `CheckInResult` | `CheckInResult.java` | Hoàn thành |
| T02 | Thiết kế thực thể JPA lưu nhật ký | `TicketCheckInLog.java` | Hoàn thành |
| T03 | Đăng ký các mã lỗi check-in đặc thù | `ErrorCode.java` | Hoàn thành |
| T04 | Xây dựng các lớp DTO Request/Response | Thư mục `dto/request/`, `dto/response/` | Hoàn thành |
| T05 | Tích hợp Khóa bi quan `findByCodeForUpdate` | `TicketRepository.java` | Hoàn thành |
| T06 | Xây dựng Repository lưu trữ log | `TicketCheckInLogRepository.java` | Hoàn thành |
| T07 | Khai báo nghiệp vụ Service | `CheckInService.java` | Hoàn thành |
| T08 | Triển khai logic nghiệp vụ và bộ phân giải QR | `CheckInServiceImpl.java` | Hoàn thành |
| T09 | Khai báo Controller và phân quyền | `CheckInController.java` | Hoàn thành |
| T10 | Viết mã kiểm thử tự động | `CheckInServiceTest.java` | Hoàn thành |
| T11 | Soạn thảo 12 tài liệu SDD thiết kế hệ thống | Thư mục `bus-ticket-sdd/docs/changes/BT-CHECKIN-001/` | Hoàn thành |
| T12 | Chạy biên dịch và kiểm thử hồi quy thành công | `mvn clean compile`, `mvn test` | Hoàn thành |
