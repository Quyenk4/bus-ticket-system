# Report: BT-BUS-001-FE (Frontend Bus Management)

## 1. Kết quả thực hiện
- Đã triển khai thành công giao diện quản lý xe khách.
- `BusManagementPage`: Đầy đủ tính năng danh sách, lọc, tìm kiếm, phân trang.
- `BusDetailPage`: Hiển thị chi tiết và vẽ sơ đồ ghế trực quan, hỗ trợ nhiều tầng (Sleeper) và một tầng (Seat, Limousine).
- `BusFormModal`: Chức năng thêm/sửa hoạt động tốt, hiển thị thông báo lỗi từ BE đúng cách.
- Tích hợp thành công API thông qua `busApi.js`.
- Áp dụng phân quyền chặt chẽ giữa ADMIN và STAFF trên UI.

## 2. Kiểm thử
- Các luồng nghiệp vụ đã được kiểm thử trên Frontend.
- Sơ đồ ghế hiển thị đúng định dạng ma trận và tên ghế.
- Phân quyền: Đăng nhập STAFF thành công và không thấy nút Thêm/Sửa.

## 3. Trạng thái
- **Hoàn thành**.
