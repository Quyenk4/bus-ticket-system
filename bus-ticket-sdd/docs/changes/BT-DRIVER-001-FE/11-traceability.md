# Traceability Matrix (Ma trận nguồn gốc)

| Requirement | Implementation Component | Verification Test Case |
|---|---|---|
| REQ-FE-01: Giao diện danh sách tài xế với Grid. | `DriverManagementPage.jsx`, `DriverTable.jsx` | TC_FE_09, Trực quan bằng mắt |
| REQ-FE-02: Modal Thêm/Sửa & Validate Client. | `DriverFormModal.jsx`, `driverApi.js` | TC_FE_01, TC_FE_02, TC_FE_03, TC_FE_04 |
| REQ-FE-03: Xem chi tiết 3 phần. | `DriverDetailPage.jsx` | TC_FE_09 |
| REQ-FE-04: API Integration các action trạng thái. | `driverApi.js`, `DriverTable.jsx`, `DriverDetailPage.jsx` | TC_FE_08 |
| REQ-FE-05: RBAC - Khóa quyền với role STAFF. | Custom UI dựa trên role lấy từ `useAuth()` | TC_FE_07 |
| REQ-FE-06: Tích hợp Sidebar. | `App.jsx`, `InternalSidebar.jsx` | Trực quan bằng mắt |
| REQ-FE-07: Search, Filter theo Backend Params | `DriverManagementPage.jsx` State và Effect | TC_FE_05, TC_FE_06 |
