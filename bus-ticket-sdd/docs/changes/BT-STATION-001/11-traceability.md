# 🔗 Ma trận Truy xuất Nguồn gốc (Traceability Matrix): BT-STATION-001

---

## 1. Từ Yêu cầu đến Triển khai (Requirements to Implementation - R2I)

| Mã Yêu cầu (Req ID) | Yêu cầu (Requirement) | Phần Đặc tả (Spec Section) | Hiện vật Triển khai (Implementation Artifacts) |
|--------|-------------|--------------|-------------------------|
| **REQ-STATION-01** | Các thao tác CRUD cho Station | Phần 2 | `StationController`, `StationService`, `StationRepository`, `Station.java` |
| **REQ-STATION-02** | CRUD cho Pickup/Dropoff Points | Phần 2 | `PickupPointController`, `DropoffPointController`, Services, Repositories, Entities |
| **REQ-STATION-03** | Xóa mềm (Soft Delete - Toggle Status) | Phần 2 | Các phương thức `changeStatus` trong Station, Pickup, và Dropoff services. |
| **REQ-STATION-04** | Kiểm soát truy cập dựa trên vai trò (Role-based Access Control) | Phần 3 | `@PreAuthorize` với `hasAuthority('ADMIN')` và `hasAnyAuthority('ADMIN', 'STAFF')` |
| **REQ-STATION-05** | Phân trang & Lọc (Pagination & Filtering) | Phần 2 | `StationController.getStations` sử dụng `Pageable` của Spring Data |
| **REQ-STATION-06** | Xác thực Dữ liệu (Data Validation) | Phần 2 | `@Valid`, Giới hạn tọa độ trong `StationRequest` / `PointRequest` |

---

## 2. Từ Đặc tả đến Xác minh (Specification to Verification - S2V)

| Phần Đặc tả (Spec Section) | Kịch bản Xác minh (Validation Scenario) | Trạng thái (Status) | Bằng chứng (Evidence) |
|--------------|---------------------|--------|----------|
| Phần 2 | Create/Update Station | ✅ PASS | `10-test-results.md` (TC-05, TC-06, TC-12) |
| Phần 2 | Read/List Stations | ✅ PASS | `10-test-results.md` (TC-07 đến TC-11) |
| Phần 2 | Quản lý Points (Points Management) | ✅ PASS | `10-test-results.md` (TC-16 đến TC-22) |
| Phần 2 | Kích hoạt Xóa mềm (Soft Delete Activation) | ✅ PASS | `10-test-results.md` (TC-15, TC-19, TC-22) |
| Phần 3 | Kiểm soát Truy cập / RBAC | ✅ PASS | `10-test-results.md` (TC-23 đến TC-27) |

---

## 3. Nhật ký Triển khai & Sự tuân thủ (Implementation Log & Compliance)

- **Tiêu chuẩn hóa Bảo mật**: Đã thay thế các kiểm tra `hasRole`/`ROLE_` cũ bằng các biểu thức khớp quyền (authority) chính xác (`hasAuthority`).
- **Tính Toàn vẹn của Thực thể (Entity Integrity)**: Các entities `Station`, `PickupPoint`, và `DropoffPoint` tuân thủ nghiêm ngặt các mẫu kiểm toán (auditing patterns) và logic đồng thời (concurrency logic).
- **Tính Nhất quán của API (API Consistency)**: Tuân thủ định dạng `ApiResponse` chung với các mã trạng thái HTTP chính xác (201 Created, 200 OK, 403 Forbidden).
- **Trạng thái Truy xuất Nguồn gốc (Traceability Status)**: 100% các yêu cầu đã định nghĩa được bao phủ bởi các bài kiểm thử chức năng (functional tests) và xác thực API qua Postman.
