# Traceability Matrix (Ma trận truy vết Frontend)

Ma trận dưới đây liên kết các yêu cầu của ticket `BT-MY-PROFILE-001-FE` với các tệp tin thay đổi và kịch bản kiểm thử:

| Mã Yêu Cầu | Nội dung yêu cầu giao diện | File thay đổi | Test Case | Trạng thái |
|---|---|---|---|---|
| **REQ-01** | Tạo tệp gọi API hồ sơ cá nhân | [myProfileApi.js](file:///c:/Doan/bus-ticket-fe/src/api/myProfileApi.js) | — | **Completed** |
| **REQ-02** | Đồng bộ context tên tức thời | [AuthContext.jsx](file:///c:/Doan/bus-ticket-fe/src/context/AuthContext.jsx) | **TC-01** | **Completed** |
| **REQ-03** | Menu điều hướng nhanh trên Header | [InternalHeader.jsx](file:///c:/Doan/bus-ticket-fe/src/components/internal/InternalHeader.jsx) | **TC-01**, **TC-05** | **Completed** |
| **REQ-04** | Đóng dropdown an toàn (ESC, click ngoài) | [InternalHeader.jsx](file:///c:/Doan/bus-ticket-fe/src/components/internal/InternalHeader.jsx) | — | **Completed** |
| **REQ-05** | Nhóm Hệ thống cho vai trò STAFF ở Sidebar | [InternalSidebar.jsx](file:///c:/Doan/bus-ticket-fe/src/components/internal/InternalSidebar.jsx) | — | **Completed** |
| **REQ-06** | Link hồ sơ ở Sidebar cho vai trò DRIVER | [InternalSidebar.jsx](file:///c:/Doan/bus-ticket-fe/src/components/internal/InternalSidebar.jsx) | — | **Completed** |
| **REQ-07** | Đăng ký router `/internal/me/profile` bảo mật | [App.jsx](file:///c:/Doan/bus-ticket-fe/src/App.jsx) | — | **Completed** |
| **REQ-08** | Trang hồ sơ cá nhân và Skeleton loading | [MyProfilePage.jsx](file:///c:/Doan/bus-ticket-fe/src/pages/internal/profile/MyProfilePage.jsx) | — | **Completed** |
| **REQ-09** | Form chỉnh sửa Họ tên & Regex SĐT | [MyProfilePage.jsx](file:///c:/Doan/bus-ticket-fe/src/pages/internal/profile/MyProfilePage.jsx) | **TC-02** | **Completed** |
| **REQ-10** | Trực quan hóa các trường Chỉ Đọc | [MyProfilePage.jsx](file:///c:/Doan/bus-ticket-fe/src/pages/internal/profile/MyProfilePage.jsx) | — | **Completed** |
| **REQ-11** | Đọc tóm tắt Staff/Driver liên kết | [MyProfilePage.jsx](file:///c:/Doan/bus-ticket-fe/src/pages/internal/profile/MyProfilePage.jsx) | — | **Completed** |
| **REQ-12** | Thẻ rỗng trống sạch cho ADMIN | [MyProfilePage.jsx](file:///c:/Doan/bus-ticket-fe/src/pages/internal/profile/MyProfilePage.jsx) | — | **Completed** |
| **REQ-13** | Cơ chế retry phục hồi khi API lỗi | [MyProfilePage.jsx](file:///c:/Doan/bus-ticket-fe/src/pages/internal/profile/MyProfilePage.jsx) | — | **Completed** |
| **REQ-14** | Modal đổi mật khẩu an toàn & Xóa RAM | [ChangePasswordModal.jsx](file:///c:/Doan/bus-ticket-fe/src/pages/internal/profile/components/ChangePasswordModal.jsx) | **TC-03**, **TC-04** | **Completed** |
| **REQ-15** | Bố cục responsive mobile 375px | [MyProfilePage.jsx](file:///c:/Doan/bus-ticket-fe/src/pages/internal/profile/MyProfilePage.jsx) | **TC-05** | **Completed** |
