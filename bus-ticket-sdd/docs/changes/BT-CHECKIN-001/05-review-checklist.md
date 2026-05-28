# 05-review-checklist.md: Danh sách kiểm duyệt mã nguồn BT-CHECKIN-001

Biểu mẫu tự kiểm tra và đánh giá chất lượng mã nguồn trước khi tích hợp vào nhánh chính:

- [x] **1. Tuân thủ thiết kế Cơ sở dữ liệu**
  - [x] Thực thể `TicketCheckInLog` tuân thủ đúng cấu trúc 13 cột đã thống nhất.
  - [x] Kiểu kết quả sử dụng đúng Enum `CheckInResult` trong cùng package với các enum khác.
  - [x] Thừa hành an toàn, không có thao tác xóa mềm trên log.

- [x] **2. Chống lỗi đồng thời (Race Condition)**
  - [x] Sử dụng truy vấn nạp bi quan `findByCodeForUpdate` có chỉ thị `@Lock(LockModeType.PESSIMISTIC_WRITE)`.
  - [x] Nghiệp vụ `confirm` và `confirm-code` bắt buộc đi qua khóa này để khóa bản ghi tức thì.

- [x] **3. Logic Nghiệp vụ (Business Rules)**
  - [x] Loại bỏ hoàn toàn quy tắc chặn thời gian soát vé 120 phút.
  - [x] Kiểm tra chặt chẽ trạng thái chuyến đi (`BOARDING` và `RUNNING` khả dụng; `SCHEDULED`, `COMPLETED`, `CANCELLED` bị chặn).
  - [x] Trả về chính xác các mã lỗi đặc thù: `CHECK_IN_ALREADY_DONE`, `CHECK_IN_TICKET_CANCELLED`, `CHECK_IN_TRIP_NOT_ALLOWED`.

- [x] **4. An toàn Luồng dữ liệu (Transaction & Lazy Loading)**
  - [x] Đánh dấu `@Transactional` ở tầng Service để duy trì phiên kết nối Hibernate.
  - [x] Việc chuyển đổi DTO sang response thực hiện ngay trong Transaction để tránh lỗi nạp chậm `LazyInitializationException`.

- [x] **5. Kiểm duyệt An ninh (Authorization)**
  - [x] Các endpoint soát vé mở cho vai trò `ADMIN`, `STAFF`, `DRIVER`.
  - [x] Endpoint lịch sử nhật ký `logs` bị chặn đối với vai trò `DRIVER`.
  - [x] Sử dụng phân quyền dựa trên quyền hạn `hasAnyAuthority` đồng bộ.
