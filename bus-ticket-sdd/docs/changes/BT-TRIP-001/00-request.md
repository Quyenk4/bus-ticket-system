# Request Document

**Ticket**: BT-TRIP-001 | Backend Trip Management
**Loại yêu cầu**: Tính năng mới (Feature)
**Mô tả**:
Xây dựng nền tảng Quản lý Chuyến xe (Trip Management) trên Backend. 
Chuyến xe là khái niệm gắn kết Tuyến đường (Route), Xe (Bus), Tài xế (Driver), Thời gian khởi hành và là bước đệm chuẩn bị cho hệ thống Đặt vé (Booking) và Thanh toán (Payment) trong tương lai.

**Các yêu cầu chính**:
1. Triển khai 2 Entity chính: `Trip` và `TripSeat`.
2. Tạo Snapshot của sơ đồ ghế (`BusSeat`) sang `TripSeat` mỗi khi tạo hoặc thay đổi xe cho chuyến.
3. Hỗ trợ Soft-delete với trường `active` và `deletedAt`.
4. Cơ chế kiểm tra trùng lặp (Overlap check) cho Xe và Tài xế theo khung giờ chạy.
5. Cung cấp bộ API CRUD đầy đủ và phân quyền (ADMIN: Full, STAFF: Read-only).
6. Quy định rõ quy trình chuyển trạng thái (Status Transition) của chuyến đi.
