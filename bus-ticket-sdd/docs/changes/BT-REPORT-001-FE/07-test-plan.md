# 07-test-plan.md: Kế hoạch Kiểm thử Giao diện BT-REPORT-001-FE

## 1. Phương pháp Kiểm thử
Kiểm thử thủ công (Manual Verification) trên các trình duyệt Chrome/Safari kết hợp giả lập kích thước màn hình di động (Chrome DevTools Mobile mode) để đánh giá khả năng hiển thị responsive.

## 2. Kịch bản Kiểm thử chính
- **Kịch bản 1: Kiểm thử Phân quyền (RBAC)**:
  - Đăng nhập bằng tài khoản ADMIN -> Xác minh thấy tùy chọn menu Báo cáo xuất hiện trên Sidebar, nhấp chọn vào trang `/internal/admin/reports` tải thành công.
  - Đăng nhập bằng tài khoản STAFF -> Xác minh thấy tùy chọn menu, truy cập thành công.
  - Đăng nhập bằng tài khoản DRIVER -> Xác minh KHÔNG thấy tùy chọn menu. Nhập trực tiếp đường dẫn URL `/internal/admin/reports` -> Bị điều hướng quay về trang tổng quan `/internal`.
  - Không đăng nhập (Anonymous) -> Nhập đường dẫn URL `/internal/admin/reports` -> Bị điều hướng ra trang đăng nhập `/internal/login`.
- **Kịch bản 2: Kiểm thử Tải trì hoãn (Lazy Loading)**:
  - Mở trang Thống kê -> Nhìn Tab Tổng quan nạp dữ liệu. F12 Network tab kiểm tra chỉ có 1 API `/reports/dashboard` được kích hoạt.
  - Chuyển sang Tab Doanh thu -> API `/reports/revenue` mới bắt đầu kích hoạt và hiển thị vòng xoay nạp dữ liệu.
- **Kịch bản 3: Kiểm thử Duy trì trạng thái**:
  - Nhập bộ lọc ngày ở Tab Doanh thu -> Bấm áp dụng -> Biểu đồ và bảng dữ liệu tải ra.
  - Chuyển sang Tab Chuyến xe -> Chuyển ngược lại Tab Doanh thu -> Bộ lọc ngày đã nhập và bảng số liệu của Tab Doanh thu vẫn giữ nguyên, không bị tải lại vô ích.
- **Kịch bản 4: Kiểm thử Cảnh báo Ngày không hợp lệ**:
  - Đặt Ngày bắt đầu là `2026-05-30` và Ngày kết thúc là `2026-05-01` -> Bấm áp dụng -> Xác minh hiện thông báo lỗi ngay trên giao diện mà không gửi yêu cầu API lên máy chủ.
- **Kịch bản 5: Kiểm thử Thích ứng di động (Responsive)**:
  - Co nhỏ màn hình trình duyệt về chiều ngang `375px` -> Xác minh các biểu đồ tự co nhỏ vừa khít, các bảng chi tiết hiển thị thanh cuộn ngang mượt mà, không xuất hiện thanh cuộn ngang toàn trang (no horizontal page overflow).
