# Nguồn tài liệu (Sources)

## 1. Các file Backend thay đổi & thêm mới (Backend Files Impacted)

### Exception Layer
*   [NEW] [ErrorCode.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/exception/ErrorCode.java) (Định nghĩa lỗi nghiệp vụ)
*   [NEW] [AppException.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/exception/AppException.java) (Ngoại lệ runtime bao bọc ErrorCode)
*   [MODIFY] [GlobalExceptionHandler.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/exception/GlobalExceptionHandler.java) (Xử lý AppException tập trung)

### Entities Layer
*   [MODIFY] [Route.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/entity/Route.java) (Chứa các trường code, name, active, deletedAt, estimatedDurationMinutes và mapping Station)

### DTOs Layer
*   [NEW] [RouteRequest.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/dto/request/RouteRequest.java) (Validate Regex và thông tin tạo/sửa tuyến đường)
*   [NEW] [RouteResponse.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/dto/response/RouteResponse.java) (Trả dữ liệu dạng phẳng flat)

### Repositories Layer
*   [MODIFY] [RouteRepository.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/repository/RouteRepository.java) (Tích hợp @EntityGraph và truy vấn tìm kiếm phân trang tối ưu)

### Services Layer
*   [NEW] [RouteService.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/service/RouteService.java) (Interface nghiệp vụ)
*   [NEW] [RouteServiceImpl.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/service/impl/RouteServiceImpl.java) (Triển khai logic ràng buộc bến xe và soft delete)

### Controllers Layer
*   [NEW] [RouteController.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/controller/RouteController.java) (REST Controller công khai API kèm @PreAuthorize)

## 2. Các tài liệu SDD tham khảo (SDD References)
*   [bus-ticket-sdd/docs/changes/BT-STATION-001/](file:///c:/Doan/bus-ticket-sdd/docs/changes/BT-STATION-001/) (Tham khảo cấu trúc Station & Điểm đón/trả)
*   [bus-ticket-sdd/docs/changes/BT-AUTH-001/](file:///c:/Doan/bus-ticket-sdd/docs/changes/BT-AUTH-001/) (Tham khảo cơ chế phân quyền)
