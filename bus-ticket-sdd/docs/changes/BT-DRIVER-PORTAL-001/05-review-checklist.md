# Tài liệu 05 - Quality Assurance & Review Checklist

Bảng kiểm tra chất lượng mã nguồn trước khi tích hợp vào nhánh chính (Main branches):

- [x] **Kiểm tra phân quyền an ninh:** Mọi endpoint đều được bảo vệ bởi `@PreAuthorize("hasAnyAuthority('ADMIN', 'STAFF', 'DRIVER')")`.
- [x] **Ngăn chặn lỗ hổng IDOR:** Ở lớp dịch vụ, đã có kiểm tra programmatic logic bắt buộc `trip.driver.id == driver.id` cho vai trò `DRIVER`.
- [x] **Tránh lỗi N+1 Query:** Sử dụng `JOIN FETCH` trong các câu lệnh JPA Query ở `TripRepository` và `TicketRepository` để tải đồng thời Route, Bus, Driver và TripSeat trong một lần truy vấn duy nhất.
- [x] **Tính nhất quán của dữ liệu:** Sử dụng `@Transactional(readOnly = true)` cho các API đọc để tối ưu hiệu năng đọc từ database, và `@Transactional` cho các hàm ghi (startBoarding, startRunning, completeTrip).
- [x] **Tái sử dụng mã nguồn tối đa:** Các nghiệp vụ cập nhật trạng thái chuyến xe được ủy quyền trực tiếp cho `tripService.updateTripStatus(tripId, status)` để đảm bảo đồng bộ trạng thái tài xế khả dụng (`driver.available`) và không viết lại logic nghiệp vụ cốt lõi.
- [x] **Cấu trúc DTO đầy đủ:** Bổ sung các cờ hiệu trợ giúp Frontend (`canBoarding`, `canRunning`, `canComplete`) và trường `notCheckedInCount` vào `PassengerManifestResponse` đúng theo yêu cầu.
