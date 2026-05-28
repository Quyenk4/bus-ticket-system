# 🔍 Traceability Matrix - BT-P2-ADMIN-CANCEL-RELEASE-SEAT
## Ma trận truy vết nghiệp vụ hủy vé phía Admin giải phóng ghế

---

### 1. Bản đồ ma trận truy vết (Traceability Map)

| Mã yêu cầu | Hồ sơ Spec | Thành phần Code | Tệp tin kiểm thử | Báo cáo nghiệm thu |
| :--- | :--- | :--- | :--- | :--- |
| `BT-P2-ADMIN-CANCEL-RELEASE-SEAT` | `02-spec.md` | `TicketServiceImpl.java` | `TicketServiceTest.java` | `12-report.md` |

---

### 2. Điểm kiểm thử tương ứng (Verification Mapping)

*   **cancelTicket_Success()**: Xác thực yêu cầu "Admin hủy vé thành công sẽ giải phóng ghế `TripSeat` về `AVAILABLE` và cập nhật đơn hàng sang `CANCELLED`".
*   **cancelTicket_PartialCancellation_UpdatesBookingToPartiallyCancelled()**: Xác thực yêu cầu "Admin hủy một phần đơn hàng (hủy 1 trong 2 vé) sẽ cập nhật Booking sang `PARTIALLY_CANCELLED`".
*   **cancelTicket_TripCompleted_ThrowsException()**: Xác thực chốt chặn an toàn "Không cho phép hủy vé đối với các chuyến xe đã hoàn thành `COMPLETED`".
*   **cancelTicket_AlreadyCheckedIn_ThrowsException()**: Xác thực chốt chặn an toàn "Không cho phép hủy vé đã được soát check-in".
