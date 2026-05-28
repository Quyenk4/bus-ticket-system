# Test Results | BT-STATION-001-FE

## Môi trường test
- Backend: http://localhost:8080/api/v1 (Mock server hoặc Backend server chạy seed SQL)
- Frontend: http://localhost:5173 (Dev server hoặc Product build chạy qua preview)
- Trình duyệt: Chrome / Microsoft Edge
- Tài khoản thử nghiệm:
  - ADMIN: admin / admin123
  - STAFF: staff / staff123
  - CUSTOMER: customer / customer123

## Kết quả test chi tiết (Blackbox Testcases)

| STT | Mã kiểm thử | Kịch bản kiểm thử | Kết quả mong đợi | Trạng thái | Ghi chú |
|:---:|:---|:---|:---|:---:|:---|
| 1 | **TC01** | Truy cập trang quản lý `/internal/admin/stations` bằng quyền CUSTOMER | Bị chặn truy cập, hệ thống tự động redirect về trang dành riêng cho khách hàng `/customer` hoặc `/customer/login` | ✅ Pass | Cross-portal security chặn đứng truy cập trái phép |
| 2 | **TC02** | STAFF xem danh sách bến xe | Hiển thị đầy đủ danh sách bến xe, bộ lọc, phân trang. Tuy nhiên, các nút hành động (Tạo mới, Sửa, Đổi trạng thái) đều bị `disabled` và hiển thị tooltip báo lỗi quyền hạn khi hover. | ✅ Pass | Tooltip hiển thị chuẩn: "Bạn không có quyền thực hiện chức năng này" |
| 3 | **TC03** | ADMIN tạo mới Bến xe (Thiếu trường & Đầy đủ trường) | - Khi thiếu dữ liệu (ví dụ bỏ trống tên bến xe): Form báo lỗi đỏ, chặn submit.<br>- Khi điền đầy đủ dữ liệu hợp lệ: Gửi request POST thành công, modal đóng lại, thông báo thành công và bảng cập nhật tức thì. | ✅ Pass | Validation phía client hoạt động mượt mà |
| 4 | **TC04** | ADMIN chuyển trạng thái hoạt động của Bến xe | ADMIN click bật/tắt công tắc trạng thái. Hệ thống thực hiện gửi PATCH request thành công, cập nhật Badge từ "Đang hoạt động" sang "Tạm ngưng" và ngược lại. | ✅ Pass | Gọi đúng API `/stations/{id}/status` |
| 5 | **TC05** | Xem chi tiết bến xe và quản lý Điểm đón/trả | ADMIN/STAFF click vào nút "Chi tiết". Trang chuyển hướng về `/internal/admin/stations/:id`. Các Tab Điểm đón và Điểm trả tải dữ liệu độc lập. ADMIN có thể thêm/sửa/vô hiệu hóa các điểm này thành công. | ✅ Pass | Tabs chuyển đổi trơn tru, hiển thị đầy đủ thông tin chi tiết bến xe ở phần đầu trang |

## Build & Kiểm thử Tĩnh (Build Verification)
- Chạy lệnh `npm run build` thành công, không phát sinh bất kỳ cảnh báo nghiêm trọng hay lỗi biên dịch nào.
- Toàn bộ assets được tạo và tối ưu hóa tốt trong thư mục `dist/`.
