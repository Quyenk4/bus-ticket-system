# Tài liệu 11 - Traceability Matrix

Bản ma trận truy vết kiểm soát tính hoàn thiện của phân hệ giao diện cổng điều hành tài xế:

| Mã yêu cầu | Yêu cầu nghiệp vụ Frontend | File thành phần UI cài đặt | Kịch bản kiểm chứng |
| :--- | :--- | :--- | :--- |
| **REQ-01** | DRIVER xem chuyến xe được phân công | `DriverPortalTripsPage.jsx` | `TC-01`, `TC-03` |
| **REQ-02** | DRIVER xem danh sách hành khách Manifest | `DriverPortalTripDetailPage.jsx` | `TC-04`, `TC-06` |
| **REQ-03** | ADMIN/STAFF giám sát hoạt động điều hành | `DriverPortalTripsPage.jsx`, `InternalSidebar.jsx` | `TC-02`, `TC-04` |
| **REQ-04** | Nhãn trạng thái xe & Màu sắc chuẩn hóa | `DriverPortalTripsPage.jsx` | `TC-03`, `TC-04` |
| **REQ-05** | Nút bấm điều hành đón khách (Boarding) | `DriverPortalTripDetailPage.jsx` | `TC-06`, `TC-10` |
| **REQ-06** | Nút bấm điều hành chạy xe (Running) | `DriverPortalTripDetailPage.jsx` | `TC-07`, `TC-10` |
| **REQ-07** | Nút bấm điều hành hoàn thành chuyến | `DriverPortalTripDetailPage.jsx` | `TC-08`, `TC-10` |
| **REQ-08** | Cảnh báo danh sách ghế chưa check-in | `DriverPortalTripDetailPage.jsx` (Modal Warning) | `TC-08` |
| **REQ-09** | Nút soát vé nhanh chuyển tiếp thông minh | `DriverPortalTripDetailPage.jsx` | `TC-09` |
| **REQ-10** | Tải trước UI (Loading Skeletons) | `DriverPortalTripsPage.jsx` | `TC-03` |
| **REQ-11** | Chống click đúp (Button safety) | `DriverPortalTripDetailPage.jsx` | `TC-06`, `TC-07` |
| **REQ-12** | Ghim hành động cố định đáy di động | `DriverPortalTripDetailPage.jsx` (Sticky Bottom) | `TC-10` |
| **REQ-13** | Tương thích giao diện 375px | Toàn bộ components màn hình | `TC-10` |
| **REQ-14** | Tự động làm mới sau thao tác (Auto-reload) | `DriverPortalTripDetailPage.jsx` | `TC-06`, `TC-07` |
