# Nguồn tài liệu (Sources)

## 1. Các file Backend thay đổi & thêm mới (Backend Files Impacted)

### Entities Layer (Lớp Thực thể)
*   [NEW] [Bus.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/entity/Bus.java) (Thực thể Xe khách)
*   [NEW] [BusSeat.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/entity/BusSeat.java) (Thực thể Ghế xe khách)
*   [NEW] [BusType.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/entity/BusType.java) (Enum các loại xe khách: SEAT, SLEEPER, LIMOUSINE)
*   [NEW] [SeatType.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/entity/SeatType.java) (Enum các loại ghế: NORMAL, VIP, BED)

### Exception Layer (Lớp Ngoại lệ)
*   [MODIFY] [ErrorCode.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/exception/ErrorCode.java) (Bổ sung mã lỗi: BUS_NOT_FOUND, DUPLICATE_BUS_CODE, DUPLICATE_LICENSE_PLATE, BUS_HAS_TRIPS, BUS_CODE_INVALID)

### DTOs Layer (Lớp Truyền tải Dữ liệu)
*   [NEW] [BusRequest.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/dto/request/BusRequest.java) (Validate dữ liệu xe khách đầu vào)
*   [NEW] [BusResponse.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/dto/response/BusResponse.java) (DTO phẳng trả thông tin xe khách kèm busTypeLabel)
*   [NEW] [BusSeatResponse.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/dto/response/BusSeatResponse.java) (DTO phẳng trả thông tin sơ đồ ghế kèm seatTypeLabel)

### Repositories Layer (Lớp Truy vấn Cơ sở dữ liệu)
*   [NEW] [BusRepository.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/repository/BusRepository.java) (Truy vấn xe khách)
*   [NEW] [BusSeatRepository.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/repository/BusSeatRepository.java) (Truy vấn ghế xe)

### Services Layer (Lớp Nghiệp vụ)
*   [NEW] [BusSeatGenerationService.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/service/BusSeatGenerationService.java) (Interface sinh sơ đồ ghế)
*   [NEW] [BusSeatGenerationServiceImpl.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/service/impl/BusSeatGenerationServiceImpl.java) (Triển khai thuật toán sinh sơ đồ ghế theo loại xe)
*   [NEW] [BusService.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/service/BusService.java) (Interface nghiệp vụ xe khách)
*   [NEW] [BusServiceImpl.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/service/impl/BusServiceImpl.java) (Triển khai logic CRUD xe khách, soft delete và khóa chuyến xe)

### Security Layer (Lớp Cấu hình Bảo mật)
*   [MODIFY] [SecurityConfig.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/config/SecurityConfig.java) (Bổ sung annotation `@EnableMethodSecurity` kích hoạt `@PreAuthorize`)

### Controllers Layer (Lớp API Endpoint)
*   [NEW] [BusController.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/controller/BusController.java) (REST API endpoints và cấu hình phân quyền)

## 2. Các tài liệu SDD tham khảo (SDD References)
*   [bus-ticket-sdd/docs/changes/BT-ROUTE-001/](file:///c:/Doan/bus-ticket-sdd/docs/changes/BT-ROUTE-001/) (Tham khảo cấu trúc spec và report quản lý Tuyến đường)
*   [bus-ticket-sdd/docs/changes/BT-STATION-001/](file:///c:/Doan/bus-ticket-sdd/docs/changes/BT-STATION-001/) (Tham khảo cấu trúc bến xe)
*   [bus-ticket-sdd/docs/changes/BT-AUTH-001/](file:///c:/Doan/bus-ticket-sdd/docs/changes/BT-AUTH-001/) (Tham khảo cơ chế phân quyền)
