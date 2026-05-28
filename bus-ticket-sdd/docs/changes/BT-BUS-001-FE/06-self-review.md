# Self-Review | BT-BUS-001-FE

## Checklist Đã Đánh Giá & Xác Nhận
- [x] **Giao diện chuẩn Branding:** Sử dụng đúng tông màu Navy Blue + Gold đồng bộ. Bố cục được căn chỉnh theo lưới (Grid) một cách gọn gàng và trực quan, cùng các hiệu ứng hover, shadow mượt mà theo TailwindCSS.
- [x] **Tiếng Việt 100%:** Các nhãn, mô tả, thông báo lỗi, cảnh báo và cấu trúc thông tin xe (Tên xe, Mã xe, Biển số, Loại xe, Tổng số ghế) đều được việt hóa hoàn toàn.
- [x] **Hiển thị Sơ đồ Ghế Trực Quan:** `SeatLayoutVisualizer` render giao diện theo chuẩn ma trận (tầng, hàng, cột), hỗ trợ hiển thị 2 tầng độc lập, ghế trống/có người theo trạng thái (chờ tích hợp với hệ thống đặt vé sau).
- [x] **Phân Quyền Chặt Chẽ:**
  - ADMIN: Hiển thị và truy cập đầy đủ các nút hành động (Thêm mới, Cập nhật, Đổi trạng thái).
  - STAFF: Được phép xem danh sách, chi tiết, sơ đồ ghế nhưng bị vô hiệu hóa (`disabled`) các hành động thay đổi dữ liệu kèm thông báo tooltip từ chối cấp quyền.
  - CUSTOMER / DRIVER: Chặn tại tầng router (`App.jsx`).
- [x] **Validation Form Nghiêm Ngặt:**
  - `licensePlate`: Ép tự động viết hoa, kiểm tra sơ bộ chuỗi không rỗng.
  - `code`: Mã xe tự động uppercase và check regex `^[A-Z0-9-]+$`.
  - Không cho phép chỉnh sửa loại xe hoặc số lượng ghế nếu xe đã phát sinh dữ liệu (Validation từ backend, frontend xử lý bắt lỗi và hiển thị rõ ràng).
- [x] **UX Status Change:** Hành động thay đổi trạng thái hoạt động (Active/Inactive) của xe thông báo qua `window.confirm` với nội dung xác nhận minh bạch.
- [x] **Auto-Reset Phân Trang:** Áp dụng logic chuẩn từ các module trước. Backend trả về 0-based index page. Giao diện tự động phục hồi trang khi phát hiện list rỗng do xóa bản ghi cuối cùng của 1 trang.
- [x] **Biên dịch Hoàn hảo:** Lệnh `npm run build` hoàn thành không lỗi.

## Kiến Trúc Component
- `busApi.js`: Tập trung các API call liên quan tới xe (CRUD, lấy trạng thái ghế, thay đổi trạng thái).
- `BusManagementPage.jsx`: Quản lý danh sách, tìm kiếm, lọc và phân trang xe.
- `BusFormModal.jsx`: Modal form thêm mới, chỉnh sửa dữ liệu của xe cùng xử lý validation.
- `SeatLayoutVisualizer.jsx`: Component xử lý logic sắp xếp sơ đồ ghế dựa trên ma trận (rowIndex, columnIndex) theo từng tầng (floorNo).
- `BusDetailPage.jsx`: Hiển thị chi tiết thông tin xe và nhúng sơ đồ ghế (SeatLayoutVisualizer).
