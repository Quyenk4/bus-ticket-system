# Traceability Matrix (Ma trận truy vết)

Ma trận dưới đây thể hiện sự liên kết chặt chẽ từ yêu cầu nghiệp vụ (Business Requirements), các tệp tin mã nguồn thay đổi (Source Files), đến các kịch bản kiểm thử tương ứng (Test Cases) nhằm đảm bảo không bỏ sót bất kỳ yêu cầu nào.

## 1. Bảng truy vết yêu cầu nghiệp vụ

| Mã Yêu Cầu | Nội dung yêu cầu | Tệp tin mã nguồn thay đổi | Test Case tương ứng | Trạng thái |
|---|---|---|---|---|
| **REQ-01** | Tạo file gọi API hồ sơ nhân sự | [staffProfileApi.js](file:///c:/Doan/bus-ticket-fe/src/api/staffProfileApi.js) | — | **Completed** |
| **REQ-02** | Phân quyền router admin/staff | [App.jsx](file:///c:/Doan/bus-ticket-fe/src/App.jsx) | **TC-04** | **Completed** |
| **REQ-03** | Menu điều hướng Sidebar | [InternalSidebar.jsx](file:///c:/Doan/bus-ticket-fe/src/components/internal/InternalSidebar.jsx) | **TC-04** | **Completed** |
| **REQ-04** | Chuẩn hóa màu sắc Badges | [staffUtils.js](file:///c:/Doan/bus-ticket-fe/src/utils/staffUtils.js) | **TC-04**, **TC-05** | **Completed** |
| **REQ-05** | Form thêm/sửa nhân viên | [StaffProfileFormModal.jsx](file:///c:/Doan/bus-ticket-fe/src/pages/internal/staff/components/StaffProfileFormModal.jsx) | **TC-01**, **TC-02**, **TC-03** | **Completed** |
| **REQ-06** | Liên kết tài khoản không trùng lặp | [LinkStaffUserModal.jsx](file:///c:/Doan/bus-ticket-fe/src/pages/internal/staff/components/LinkStaffUserModal.jsx) | **TC-07** | **Completed** |
| **REQ-07** | Lọc cache client-side | [LinkStaffUserModal.jsx](file:///c:/Doan/bus-ticket-fe/src/pages/internal/staff/components/LinkStaffUserModal.jsx) | **TC-07** | **Completed** |
| **REQ-08** | Chế độ chỉ đọc cho STAFF | [StaffManagementPage.jsx](file:///c:/Doan/bus-ticket-fe/src/pages/internal/staff/StaffManagementPage.jsx) | **TC-04** | **Completed** |
| **REQ-09** | Xóa mềm & Ràng buộc confirm | [StaffManagementPage.jsx](file:///c:/Doan/bus-ticket-fe/src/pages/internal/staff/StaffManagementPage.jsx) | **TC-06** | **Completed** |
| **REQ-10** | Phân trang an toàn | [StaffManagementPage.jsx](file:///c:/Doan/bus-ticket-fe/src/pages/internal/staff/StaffManagementPage.jsx) | — | **Completed** |
| **REQ-11** | Giao diện mobile di động (375px) | [StaffManagementPage.jsx](file:///c:/Doan/bus-ticket-fe/src/pages/internal/staff/StaffManagementPage.jsx) | **TC-05** | **Completed** |
| **REQ-12** | Trang xem chi tiết, audit logs | [StaffDetailPage.jsx](file:///c:/Doan/bus-ticket-fe/src/pages/internal/staff/StaffDetailPage.jsx) | **TC-04** | **Completed** |
