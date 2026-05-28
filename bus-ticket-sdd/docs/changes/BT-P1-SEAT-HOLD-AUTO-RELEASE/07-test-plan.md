# 🧪 Test Plan - BT-P1-SEAT-HOLD-AUTO-RELEASE
## Kế hoạch kiểm thử tự động giải phóng ghế

*   **Mục tiêu**: Đảm bảo scheduler quét đúng và khôi phục trạng thái ghế an toàn.
*   **Kiểm thử tự động**: JUnit Test case giả lập đơn hàng có `createdAt` cũ hơn 15 phút, kích hoạt hàm scheduler và xác thực trạng thái đơn hàng chuyển sang `EXPIRED`, trạng thái ghế chuyển sang `AVAILABLE`.