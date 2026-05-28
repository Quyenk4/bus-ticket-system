# 11-traceability.md: Ma trận truy vết yêu cầu BT-CHECKIN-001

Tài liệu này ánh xạ các yêu cầu nghiệp vụ đến các thành phần cài đặt kỹ thuật và các ca kiểm thử tương ứng để đảm bảo tính bao phủ đầy đủ (100% Traceability).

## Bảng Ma trận Truy vết (Traceability Matrix)

| Mã yêu cầu | Mô tả yêu cầu nghiệp vụ | Thành phần Cài đặt Kỹ thuật | Ca kiểm thử kiểm chứng (Test Case) |
| :--- | :--- | :--- | :--- |
| **REQ-01** | Quét xem trước thông tin vé xe từ mã QR | `CheckInController.previewTicketByQrPayload`, `CheckInServiceImpl.previewByQrPayload` | Ca kiểm thử 1 (JUnit: `previewByQrPayload_Success`) |
| **REQ-02** | Xử lý lỗi khi mã QR sai định dạng hoặc trống | `CheckInServiceImpl.parseTicketCodeFromQrPayload` | Ca kiểm thử 2 (JUnit: `previewByQrPayload_InvalidQr`) |
| **REQ-03** | Xác nhận check-in qua mã QR của chuyến BOARDING/RUNNING | `CheckInController.confirmCheckInByQrPayload`, `CheckInServiceImpl.confirmByQrPayload` | Ca kiểm thử 3 (JUnit: `confirmByQrPayload_Success`) |
| **REQ-04** | Chặn đứng hành vi check-in trùng lặp (Double check-in) | `TicketRepository.findByCodeForUpdate` (Pessimistic Lock) | Ca kiểm thử 4, Ca kiểm thử 11 (JUnit: `confirmByQrPayload_AlreadyCheckedIn`) |
| **REQ-05** | Chặn đứng check-in vé đã bị hủy | `CheckInServiceImpl.validateCheckInAllowed` | Ca kiểm thử 5 (JUnit: `confirmByQrPayload_CancelledTicket`) |
| **REQ-06** | Chặn đứng check-in chuyến xe trạng thái SCHEDULED/CANCELLED | `CheckInServiceImpl.validateCheckInAllowed` | Ca kiểm thử 6 (JUnit: `confirmByQrPayload_TripNotBoarding`) |
| **REQ-07** | Cho phép check-in thủ công qua mã vé | `CheckInController.confirmCheckInByTicketCode` | Ca kiểm thử 7 (JUnit: `confirmByTicketCode_Success`) |
| **REQ-08** | Ghi nhận Audit Log lịch sử soát vé chi tiết | `CheckInServiceImpl.createLog`, `TicketCheckInLog` JPA Entity | Ca kiểm thử 8, Ca kiểm thử 10 (JUnit: `getLogs_Success`) |
| **REQ-09** | Phân quyền an ninh vai trò DRIVER/STAFF/ADMIN | `CheckInController` annotation `@PreAuthorize` | Ca kiểm thử 8, Ca kiểm thử 9, Ca kiểm thử 10 |
