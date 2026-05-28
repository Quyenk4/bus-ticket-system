# Tài liệu 11 - Traceability Matrix

Bản đối chiếu truy vết nhằm chứng minh giải pháp kỹ thuật đã giải quyết toàn diện tất cả các yêu cầu nghiệp vụ đặt ra trong ticket:

| Mã yêu cầu | Yêu cầu Nghiệp vụ cốt lõi | Hiện thực ở tầng Code Backend | Kịch bản kiểm chứng |
| :--- | :--- | :--- | :--- |
| **REQ-01** | DRIVER xem các chuyến xe hôm nay | `DriverPortalServiceImpl.getTodayTrips()` | `TC-01`, `TC-05` |
| **REQ-02** | DRIVER xem các chuyến xe sắp tới | `DriverPortalServiceImpl.getUpcomingTrips()` | `TC-02`, `TC-05` |
| **REQ-03** | Xem chi tiết chuyến xe | `DriverPortalServiceImpl.getTripDetail()` | `TC-03`, `TC-05` |
| **REQ-04** | Xem danh sách hành khách Manifest | `DriverPortalServiceImpl.getPassengerManifest()` | `TC-06` |
| **REQ-05** | Ngăn chặn DRIVER xem chuyến xe khác | `DriverPortalServiceImpl.validateDriverAccess()` | `TC-04` |
| **REQ-06** | Cho phép ADMIN/STAFF xem mọi chuyến | Kiểm tra phân quyền RBAC và bỏ qua validate | `TC-05` |
| **REQ-07** | Bắt đầu đón khách (SCHEDULED ➔ BOARDING) | `DriverPortalServiceImpl.startBoarding()` | `TC-07`, `TC-10` |
| **REQ-08** | Khởi hành xe (BOARDING ➔ RUNNING) | `DriverPortalServiceImpl.startRunning()` | `TC-08`, `TC-10` |
| **REQ-09** | Hoàn thành xe (RUNNING ➔ COMPLETED) | `DriverPortalServiceImpl.completeTrip()` | `TC-09`, `TC-10` |
| **REQ-10** | Cảnh báo số khách chưa soát vé | Cảnh báo trả về ở `completeTrip` | `TC-09` |
| **REQ-11** | Sắp xếp danh sách hành khách tối ưu | `findByTripIdSortedForManifest` của TicketRepository | `TC-06` |
| **REQ-12** | Loại bỏ giao dịch chưa thanh toán | Lọc trạng thái vé khác `CANCELLED` và không lấy PENDING_PAYMENT | `TC-06` |
| **REQ-13** | Khóa/Mở khóa tài xế tự động khi xe chạy/về | Ủy thác qua `TripService.updateTripStatus()` | `TC-08`, `TC-09` |
