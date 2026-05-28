# Traceability Matrix

| Requirement ID | Requirement Description | Code Location (Class/Method) | Test Case ID | Status |
|---|---|---|---|---|
| REQ-TRIP-1 | Khởi tạo chuyến xe (Trip) | `TripServiceImpl.createTrip` | TC_BE_04 | Done |
| REQ-TRIP-2 | Overlap Check cho Tài xế | `TripRepository.existsOverlappingDriver` | TC_BE_01 | Done |
| REQ-TRIP-3 | Cập nhật Status & Available | `TripServiceImpl.updateTripStatus` | TC_BE_07 | Done |
| REQ-TRIP-4 | Validate Thời gian/Giá vé | `TripServiceImpl.validateTripTimeAndPrice` | TC_BE_02 | Done |
| REQ-TRIP-5 | Quản lý Phân quyền (RBAC) | `TripController` (`@PreAuthorize`) | STAFF_BE_03 | Done |
