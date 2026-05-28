# 📑 Specification - BT-P1-SEAT-HOLD-AUTO-RELEASE
## Đặc tả kỹ thuật phân hệ tự động quét giải phóng ghế hết hạn

---

### 1. Chu trình lập lịch vận hành (Scheduled Execution Flow)

```mermaid
graph TD
    A[Quét nền chu kỳ 1 phút] --> B[Gọi BookingRepository.findExpiredBookings]
    B --> C{Có đơn hàng hết hạn?}
    C -- Không --> D[Ghi Log & Kết thúc]
    C -- Có --> E[Lặp qua từng Đơn hàng]
    E --> F{Đơn hàng ở trạng thái PENDING_PAYMENT?}
    F -- Không --> G[Bỏ qua]
    F -- Có --> H[Quét danh sách ghế BookingSeat]
    H --> I{Ghế ở trạng thái HOLDING?}
    I -- Không --> J[Bỏ qua]
    I -- Có --> K[Chuyển ghế thành AVAILABLE & Lưu]
    K --> L[Chuyển đơn hàng thành EXPIRED & Lưu]
    L --> M[Ghi nhận nhật ký & Tiếp tục]
```

---

### 2. Thiết kế chi tiết trạng thái (State Transition Table)

| Đối tượng | Trạng thái ban đầu | Trạng thái chuyển tiếp | Ràng buộc bảo vệ (Safety Guard) |
| :--- | :--- | :--- | :--- |
| **`Booking`** | `PENDING_PAYMENT` | `EXPIRED` | Chỉ áp dụng khi `expiresAt < now()`. Không sửa các đơn `PAID`. |
| **`TripSeat`** | `HOLDING` | `AVAILABLE` | Chỉ áp dụng cho ghế thuộc đơn hàng quá hạn. Không sửa ghế `BOOKED` hoặc `BLOCKED`. |

---

### 3. Tần suất tác vụ nền (Cron Expression)
*   **Cron**: `0 */1 * * * *` (Mỗi 1 phút tại giây thứ 0).
*   **Transaction Scope**: Kích hoạt `@Transactional` mức phương thức để đảm bảo việc cập nhật ghế và trạng thái đơn hàng diễn ra đồng thời, tránh lỗi cập nhật nửa vời.
