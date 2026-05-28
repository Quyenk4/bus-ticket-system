# 🔗 Ma trận Truy xuất Nguồn gốc (Traceability Matrix): BT-ROUTE-001

---

## 1. Từ Yêu cầu đến Triển khai (Requirements to Implementation - R2I)

| Mã Yêu cầu (Req ID) | Yêu cầu nghiệp vụ (Business Requirement) | Lớp Đặc tả (Spec File) | Hiện vật Triển khai (Implementation Code) |
|--------------------|----------------------------------------|-------------------------|------------------------------------------|
| **REQ-ROUTE-01** | Bảng routes & Entity Route liên kết ManyToOne tới Station | [02-spec.md](file:///c:/Doan/bus-ticket-sdd/docs/changes/BT-ROUTE-001/02-spec.md) | [Route.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/entity/Route.java) |
| **REQ-ROUTE-02** | APIs CRUD quản lý Tuyến đường đầy đủ | [02-spec.md](file:///c:/Doan/bus-ticket-sdd/docs/changes/BT-ROUTE-001/02-spec.md) | [RouteController.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/controller/RouteController.java) |
| **REQ-ROUTE-03** | Xác thực đầu vào chặt chẽ (Validation) | [02-spec.md](file:///c:/Doan/bus-ticket-sdd/docs/changes/BT-ROUTE-001/02-spec.md) | [RouteRequest.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/dto/request/RouteRequest.java) |
| **REQ-ROUTE-04** | Mã code định dạng regex `^[A-Z0-9-]+$` | [02-spec.md](file:///c:/Doan/bus-ticket-sdd/docs/changes/BT-ROUTE-001/02-spec.md) | [RouteRequest.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/dto/request/RouteRequest.java), [RouteServiceImpl.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/service/impl/RouteServiceImpl.java) |
| **REQ-ROUTE-05** | Bắt buộc departureStation và arrivalStation khác nhau | [02-spec.md](file:///c:/Doan/bus-ticket-sdd/docs/changes/BT-ROUTE-001/02-spec.md) | [RouteServiceImpl.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/service/impl/RouteServiceImpl.java) |
| **REQ-ROUTE-06** | Báo lỗi khi liên kết với bến xe đang tạm ngưng (`active=false`) | [02-spec.md](file:///c:/Doan/bus-ticket-sdd/docs/changes/BT-ROUTE-001/02-spec.md) | [RouteServiceImpl.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/service/impl/RouteServiceImpl.java) |
| **REQ-ROUTE-07** | Phản hồi thông tin phẳng hóa (Flattened DTO) | [02-spec.md](file:///c:/Doan/bus-ticket-sdd/docs/changes/BT-ROUTE-001/02-spec.md) | [RouteResponse.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/dto/response/RouteResponse.java) |
| **REQ-ROUTE-08** | Cơ chế Xóa mềm (Soft Delete via active & deletedAt) | [02-spec.md](file:///c:/Doan/bus-ticket-sdd/docs/changes/BT-ROUTE-001/02-spec.md) | [RouteServiceImpl.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/service/impl/RouteServiceImpl.java) |
| **REQ-ROUTE-09** | Phân trang và tìm kiếm đa tiêu chí không lỗi memory-paging | [03-impl-plan.md](file:///c:/Doan/bus-ticket-sdd/docs/changes/BT-ROUTE-001/03-impl-plan.md) | [RouteRepository.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/repository/RouteRepository.java) |
| **REQ-ROUTE-10** | Phân quyền truy cập theo vai trò (RBAC) | [02-spec.md](file:///c:/Doan/bus-ticket-sdd/docs/changes/BT-ROUTE-001/02-spec.md) | [RouteController.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/controller/RouteController.java) |

---

## 2. Từ Đặc tả đến Xác minh (Specification to Verification - S2V)

| Phần Đặc tả (Spec Section) | Kịch bản Xác minh (Validation Scenario) | Trạng thái | Bằng chứng Kiểm thử (Evidence) |
|----------------------------|-----------------------------------------|------------|---------------------------------|
| CRUD & Phân trang | Tạo tuyến đường hợp lệ | ✅ PASS | [10-test-results.md](file:///c:/Doan/bus-ticket-sdd/docs/changes/BT-ROUTE-001/10-test-results.md) (TC-01) |
| Ràng buộc Duy nhất | Tạo tuyến đường trùng mã code | ✅ PASS | [10-test-results.md](file:///c:/Doan/bus-ticket-sdd/docs/changes/BT-ROUTE-001/10-test-results.md) (TC-02) |
| Định dạng Code Regex | Định dạng regex `^[A-Z0-9-]+$` | ✅ PASS | [10-test-results.md](file:///c:/Doan/bus-ticket-sdd/docs/changes/BT-ROUTE-001/10-test-results.md) (TC-03) |
| Logic Quan hệ Trạm | Trạm đi và trạm về giống nhau | ✅ PASS | [10-test-results.md](file:///c:/Doan/bus-ticket-sdd/docs/changes/BT-ROUTE-001/10-test-results.md) (TC-04) |
| Logic Hoạt động Trạm | Trạm liên kết có `active = false` | ✅ PASS | [10-test-results.md](file:///c:/Doan/bus-ticket-sdd/docs/changes/BT-ROUTE-001/10-test-results.md) (TC-05) |
| CRUD & Phân trang | Cập nhật thông tin tuyến đường | ✅ PASS | [10-test-results.md](file:///c:/Doan/bus-ticket-sdd/docs/changes/BT-ROUTE-001/10-test-results.md) (TC-06) |
| Soft Delete | Soft delete & khôi phục trạng thái | ✅ PASS | [10-test-results.md](file:///c:/Doan/bus-ticket-sdd/docs/changes/BT-ROUTE-001/10-test-results.md) (TC-07, TC-08) |
| CRUD & Phân trang | Tìm kiếm & phân trang tối ưu | ✅ PASS | [10-test-results.md](file:///c:/Doan/bus-ticket-sdd/docs/changes/BT-ROUTE-001/10-test-results.md) (TC-09) |
| Phân quyền Bảo mật | Chặn khách hàng/tài xế & phân quyền staff | ✅ PASS | [10-test-results.md](file:///c:/Doan/bus-ticket-sdd/docs/changes/BT-ROUTE-001/10-test-results.md) (TC-10, TC-11) |

---

## 3. Nhật ký Triển khai & Sự tuân thủ (Implementation Log & Compliance)

- **Đồng bộ hóa Xử lý Ngoại lệ (Unified Exception Handling)**: Sử dụng trực tiếp [AppException.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/exception/AppException.java) và [ErrorCode.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/exception/ErrorCode.java) cho tất cả các tình huống lỗi nghiệp vụ (Station ngưng hoạt động, Trạm trùng nhau, Sai định dạng code, Trùng mã code, Tuyến đường không tồn tại). Tích hợp hoàn hảo với `GlobalExceptionHandler`.
- **Tối ưu hóa Phân trang JPA**: Loại bỏ triệt để mối nguy lỗi phân trang trong bộ nhớ của Hibernate (`HHH000104`) bằng cách sử dụng `@EntityGraph(attributePaths = {"departureStation", "arrivalStation"})` kết hợp với JPQL thường (không dùng `JOIN FETCH` trong phân trang).
- **Phân quyền Chuẩn xác**: Triển khai bảo mật qua `@PreAuthorize` bằng các Quyền trần (`ADMIN`, `STAFF`) khớp hoàn toàn với cấu trúc Token hiện tại mà không bị ràng buộc bởi tiền tố mặc định `ROLE_`.
- **Làm phẳng Dữ liệu Phản hồi (Flattened Response)**: Tuân thủ yêu cầu tối giản hóa truyền dẫn qua DTO dạng phẳng (`RouteResponse` trả về ID và tên của các bến xe mà không lồng các object phức tạp).
