# 📝 Request - BT-P2-ADMIN-CANCEL-RELEASE-SEAT
## Hủy vé phía nội bộ giải phóng trạng thái ghế (Admin Ticket Cancel Seat Release)

---

### 1. Nguồn yêu cầu (Request Source)
*   **Mã số**: `BT-P2-ADMIN-CANCEL-RELEASE-SEAT`
*   **Người yêu cầu**: Khách hàng / Hệ thống Kiểm định Kiến trúc
*   **Độ ưu tiên**: 🟡 **P2 (Medium)**

---

### 2. Mô tả vấn đề (Problem Statement)
Quy trình hủy vé của Khách hàng trực tuyến thực hiện giải phóng ghế trống liên kết (`TripSeatStatus.AVAILABLE`). Tuy nhiên, quy trình hủy vé nội bộ/admin từ quầy bán vé (`TicketServiceImpl.cancelTicket`) chỉ chuyển trạng thái vé sang `CANCELLED` mà **không hề giải phóng ghế**, dẫn đến thất thoát kho ghế bán (seat inventory leak).

---

### 3. Yêu cầu chi tiết (Detailed Requirements)
1.  Nâng cấp hàm hủy vé nội bộ `cancelTicket` trong `TicketServiceImpl.java`:
    *   Chuyển trạng thái vé thành `CANCELLED`.
    *   Thiết lập thời gian hủy vé `cancelledAt`.
    *   Giải phóng trạng thái ghế xe khách `TripSeat` liên kết từ `BOOKED` về lại `AVAILABLE`.
2.  Chốt chặn an toàn (Safety Guards):
    *   Chỉ hủy khi vé đang ở trạng thái `ISSUED` (chưa check-in, chưa hủy trước đó).
    *   Tuyệt đối không cho phép hủy vé đối với các chuyến xe đã hoàn thành hành trình (`TripStatus.COMPLETED`).
3.  Cập nhật trạng thái đơn đặt vé liên đới (Booking Status Recalculation):
    *   Nếu tất cả vé trong đơn đặt vé bị hủy $\rightarrow$ Chuyển trạng thái Booking sang `CANCELLED`.
    *   Nếu chỉ hủy một số vé trong đơn $\rightarrow$ Chuyển trạng thái Booking sang `PARTIALLY_CANCELLED`.
4.  Bảo toàn 100% quy trình hủy vé tự động của khách hàng.
5.  Xây dựng đầy đủ bộ kiểm thử tự động kiểm soát chất lượng.
