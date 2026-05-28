# 07-test-plan.md: Kế hoạch Kiểm thử BT-CHECKIN-001

Tài liệu này vạch ra chiến lược kiểm thử cho phân hệ Soát vé QR Code bao gồm kiểm thử tự động và kiểm thử thủ công tích hợp.

## 1. Kiểm thử Tự động (Automated Integration Tests)
- **Công cụ sử dụng**: JUnit 5, Mockito.
- **File thực thi**: `com.quyen.bus_ticket_be.service.CheckInServiceTest`.
- **Phạm vi bảo phủ**:
  - `previewByQrPayload_Success`: Quét thử tải payload hợp lệ và tải thông tin xem trước.
  - `previewByQrPayload_InvalidQr`: Thử nghiệm tải payload sai định dạng, mong đợi ngoại lệ `INVALID_QR_PAYLOAD`.
  - `confirmByQrPayload_Success`: Soát vé thành công trên chuyến đi đang `BOARDING`, cập nhật trạng thái `CHECKED_IN` và ghi nhật ký `SUCCESS`.
  - `confirmByQrPayload_AlreadyCheckedIn`: Kiểm thử quét mã vé đã check-in trước đó, ném ngoại lệ `CHECK_IN_ALREADY_DONE` và ghi nhật ký `FAILED`.
  - `confirmByQrPayload_CancelledTicket`: Kiểm thử soát vé đã hủy, ném ngoại lệ `CHECK_IN_TICKET_CANCELLED` và ghi nhật ký `FAILED`.
  - `confirmByQrPayload_TripNotBoarding`: Kiểm thử soát vé khi chuyến đi ở trạng thái `SCHEDULED`, ném ngoại lệ `CHECK_IN_TRIP_NOT_ALLOWED` và ghi nhật ký `FAILED`.
  - `confirmByTicketCode_Success`: Soát vé thành công qua mã vé thủ công, ghi nhật ký `SUCCESS`.
  - `getLogs_Success`: Kiểm thử truy vấn nhật ký kèm sắp xếp giảm dần và bộ lọc tìm kiếm.

---

## 2. Kiểm thử Tích hợp Thủ công (Manual REST API Verification)
- **Công cụ**: Postman hoặc cURL.
- **Kịch bản kiểm chứng**:
  - Soát vé đa luồng đồng thời bằng hai tiến trình xác thực (Simultaneous check-in race condition), xác nhận cơ chế pessimistic lock chặn đứng race condition thành công.
  - Kiểm tra an ninh vai trò của Tài xế (`DRIVER`) khi truy cập `/api/v1/check-in/logs`. Đảm bảo hệ thống ném lỗi `403 Forbidden` đúng quy tắc.
