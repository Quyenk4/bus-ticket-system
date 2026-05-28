# 03-impl-plan.md: Kế hoạch Triển khai Chi tiết

## 1. Domain & JPA Entity Layer
- Tạo enum `TicketStatus` trong gói `entity/` với các giá trị `ISSUED`, `CHECKED_IN`, `CANCELLED`.
- Tạo thực thể `Ticket` trong gói `entity/` chứa các cột tương ứng đặc tả, cấu hình các mối quan hệ `@ManyToOne(fetch = FetchType.LAZY)`. Cấu hình unique index cho cột `code` và `qrCode`.

## 2. DTO Layer
- Thiết lập `TicketResponse` kế thừa Lombok `@Builder` hỗ trợ hiển thị thông tin vé đầy đủ cùng với nhãn trạng thái đã được map tập trung (`statusLabel`).
- Thiết lập `GenerateTicketsResponse` chứa danh sách chi tiết các vé được tạo cùng thống kê số lượng bản ghi xuất thành công.

## 3. Repository Layer
- Xây dựng `TicketRepository` kế thừa `JpaRepository` và `JpaSpecificationExecutor`. Khởi tạo các phương thức kiểm tra sự tồn tại `existsByCode` và đếm bản ghi `countByCreatedAtBetween`.

## 4. Service Layer
- Tạo interface `TicketService` trong gói `service/` định nghĩa đầy đủ 7 nghiệp vụ cốt lõi.
- Xây dựng `TicketServiceImpl` triển khai các nghiệp vụ:
  - Sinh mã vé an toàn chống trùng lặp.
  - Soát vé với các kiểm tra logic an toàn thời gian (120 phút trước khởi hành) và trạng thái chuyến xe (`BOARDING`, `RUNNING`).
  - Hủy vé chỉ cho trạng thái `ISSUED` mà không giải phóng ghế hay hoàn tiền.

## 5. Integration
- Tích hợp `ticketService.generateTicketsForBooking` vào trong luồng thanh toán tại quầy (`PaymentServiceImpl.confirmCounterPayment`) nằm cùng một giao dịch quản lý bởi Spring `@Transactional`.

## 6. REST Controller Exposure
- Tạo `TicketController` tại gói `controller/` để ánh xạ các endpoint REST API.
- Cấu hình phân quyền chi tiết với `@PreAuthorize` đảm bảo phân vai trò an toàn tuyệt đối. `DRIVER` chỉ được xem thông tin theo mã và thực hiện soát vé.
