# Kết quả Kiểm thử | BT-BUS-001-FE

Dưới đây là biên bản ghi nhận kết quả kiểm thử thủ công (Manual Testing) trên giao diện quản lý Xe khách.

## 1. Kết quả thực thi

| Test ID | Tên tính năng | Tình trạng | Ghi chú / Lỗi phát sinh |
|---------|---------------|------------|-------------------------|
| TC_BUS_01 | Danh sách | `PASS` | Dữ liệu hiển thị đúng định dạng. Phân trang hoạt động tốt. |
| TC_BUS_02 | Tìm kiếm | `PASS` | API phản hồi nhanh chóng, hỗ trợ tìm tương đối tốt. |
| TC_BUS_03 | Thêm mới (Thành công) | `PASS` | Validate và gửi request chuẩn, dữ liệu làm mới ngay lập tức. |
| TC_BUS_04 | Thêm mới (Lỗi Validation) | `PASS` | Input báo đỏ, form chặn submit nếu bỏ trống thông tin bắt buộc. |
| TC_BUS_05 | Sửa thông tin (Thành công) | `PASS` | API PATH xử lý chuẩn xác, UI reload dòng dữ liệu mượt mà. |
| TC_BUS_06 | Thay đổi Trạng thái | `PASS` | Nút Toggle xác nhận thông qua confirm dialog hiển thị bằng tiếng Việt 100%. |
| TC_BUS_07 | Chi tiết Xe & Sơ đồ Ghế | `PASS` | Component Visualizer vẽ chuẩn cấu trúc Grid dựa vào Tầng, Hàng, Cột. Rất trực quan. |
| TC_BUS_08 | Phân quyền (STAFF) | `PASS` | Nút chức năng bị khóa `disabled` và tooltip cảnh báo hiển thị rõ ràng. |

## 2. Kết luận
- **Tính toàn vẹn**: Luồng quản lý CRUD xe khách và hiển thị sơ đồ (layout) hoạt động trơn tru. Hệ thống phối hợp nhịp nhàng với API BE của module `BT-BUS-001`.
- **UI/UX**: `SeatLayoutVisualizer` là một điểm nhấn tốt, giao diện tổng quan trực quan và chuẩn màu.
- **Sẵn sàng**: Ứng dụng đủ điều kiện để merge vào nhánh chính.
