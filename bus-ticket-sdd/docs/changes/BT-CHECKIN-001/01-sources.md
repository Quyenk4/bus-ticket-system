# 01-sources.md: Tác động nguồn lực thay đổi BT-CHECKIN-001

Tài liệu này xác định các thành phần bị ảnh hưởng trong hệ thống cần sửa đổi hoặc tạo mới cho phân hệ Soát vé QR Code.

## 1. Thành phần Backend (`bus-ticket-be`)
Các lớp mã nguồn Java bị tác động trực tiếp:

### 1.1. Entity & Enum Layer
- **[NEW]** `com.quyen.bus_ticket_be.entity.CheckInResult`: Enum kết quả quét vé (`SUCCESS`, `FAILED`).
- **[NEW]** `com.quyen.bus_ticket_be.entity.TicketCheckInLog`: Thực thể lưu trữ lịch sử soát vé.

### 1.2. Exception Layer
- **[MODIFY]** `com.quyen.bus_ticket_be.exception.ErrorCode`: Thêm 6 mã lỗi mới về phân hệ Check-in.

### 1.3. DTO Layer
- **[NEW]** `com.quyen.bus_ticket_be.dto.request.CheckInPreviewRequest`: Yêu cầu đọc thông tin QR.
- **[NEW]** `com.quyen.bus_ticket_be.dto.request.CheckInConfirmRequest`: Yêu cầu xác nhận check-in qua QR.
- **[NEW]** `com.quyen.bus_ticket_be.dto.request.CheckInConfirmCodeRequest`: Yêu cầu check-in thủ công qua mã.
- **[NEW]** `com.quyen.bus_ticket_be.dto.response.CheckInPreviewResponse`: Dữ liệu trả về khi quét xem trước.
- **[NEW]** `com.quyen.bus_ticket_be.dto.response.CheckInResponse`: Kết quả trả về sau check-in.
- **[NEW]** `com.quyen.bus_ticket_be.dto.response.TicketCheckInLogResponse`: Kết quả truy vấn nhật ký soát vé.

### 1.4. Repository Layer
- **[MODIFY]** `com.quyen.bus_ticket_be.repository.TicketRepository`: Thêm method khóa ghi bi quan `findByCodeForUpdate`.
- **[NEW]** `com.quyen.bus_ticket_be.repository.TicketCheckInLogRepository`: Giao tiếp DB lưu nhật ký soát vé.

### 1.5. Service Layer
- **[NEW]** `com.quyen.bus_ticket_be.service.CheckInService`: Interface khai báo nghiệp vụ check-in.
- **[NEW]** `com.quyen.bus_ticket_be.service.impl.CheckInServiceImpl`: Hiện thực hóa logic soát vé, an toàn đa luồng.

### 1.6. Controller & Security Layer
- **[NEW]** `com.quyen.bus_ticket_be.controller.CheckInController`: Cung cấp 4 REST endpoints và cấu hình RBAC.
