# 01-sources.md: Nguồn ảnh hưởng frontend BT-CHECKIN-001-FE

Tài liệu này đặc tả danh sách các file nguồn bị sửa đổi hoặc tạo mới trong dự án `bus-ticket-fe`.

## 1. Các file tạo mới (New Files)
- **[NEW]** `src/api/checkInApi.js`: Tích hợp Axios kết nối 4 API của Backend.
- **[NEW]** `src/pages/internal/check-in/CheckInScannerPage.jsx`: Màn hình giao diện quét mã QR qua Camera di động, nạp Preview và hiển thị kết quả check-in.
- **[NEW]** `src/pages/internal/check-in/CheckInLogsPage.jsx`: Trang lịch sử đối soát dành riêng cho vai trò quản trị.

## 2. Các file sửa đổi (Modified Files)
- **[MODIFY]** `src/App.jsx`: Khai báo 2 Route mới cho check-in quét vé và nhật ký audit log kèm bảo mật `ProtectedRoute` theo phân quyền.
- **[MODIFY]** `src/components/internal/InternalSidebar.jsx`: Import `useAuth` để phân quyền hiển thị động Sidebar (Tài xế chỉ hiển thị Soát vé, ẩn hoàn toàn Lịch sử soát vé).
