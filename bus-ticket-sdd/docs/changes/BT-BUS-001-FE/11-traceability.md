# Ma trận Truy vết (Traceability Matrix) | BT-BUS-001-FE

Tài liệu này ánh xạ các yêu cầu nghiệp vụ đối với giao diện quản lý xe khách tới các test case tương ứng để đảm bảo mọi tính năng đã được bao phủ hoàn toàn.

| Requirement ID | Mô tả Yêu cầu | Test Cases Ánh Xạ | Trạng thái |
|----------------|---------------|-------------------|------------|
| REQ-FE-BUS-01 | Hiển thị bảng danh sách xe khách và phân trang. | TC_BUS_01 | Đạt |
| REQ-FE-BUS-02 | Hỗ trợ tìm kiếm theo Mã xe hoặc Biển số xe. | TC_BUS_02 | Đạt |
| REQ-FE-BUS-03 | Form thêm xe mới phải validate các trường bắt buộc và gửi API chính xác. | TC_BUS_03, TC_BUS_04 | Đạt |
| REQ-FE-BUS-04 | Cập nhật thông tin cơ bản của xe khách. | TC_BUS_05 | Đạt |
| REQ-FE-BUS-05 | Chức năng chuyển đổi trạng thái (Active/Inactive) qua confirm dialog. | TC_BUS_06 | Đạt |
| REQ-FE-BUS-06 | Màn hình chi tiết hiển thị trực quan thông tin và sơ đồ ghế (Seat Layout). | TC_BUS_07 | Đạt |
| REQ-FE-BUS-07 | RBAC: Chỉ ADMIN có quyền ghi dữ liệu (CRUD), STAFF bị giới hạn quyền Read-only. | TC_BUS_08 | Đạt |

## Tổng kết
Tất cả 100% các yêu cầu tính năng (Requirements) đã được bao phủ bởi kịch bản kiểm thử (Test Cases) và hoàn thành tốt trên môi trường phát triển (Dev). Module FE Bus Management sẵn sàng đưa vào vận hành.
