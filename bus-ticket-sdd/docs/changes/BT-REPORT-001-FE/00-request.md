# 00-request.md: Yêu cầu Nghiệp vụ BT-REPORT-001-FE

## 1. Yêu cầu Nghiệp vụ
Xây dựng giao diện phân hệ Báo cáo & Thống kê (Frontend Report & Dashboard) cho hệ thống quản trị nội bộ của nhà xe Quyền Chuyên:
- Cho phép tài khoản `ADMIN` và `STAFF` có quyền truy cập để xem dữ liệu vận hành.
- **Ràng buộc bảo mật (RBAC)**: Không hiển thị tùy chọn menu "Thống kê / Báo cáo" trên Sidebar của tài khoản có vai trò `DRIVER` hoặc `CUSTOMER`. Chặn truy cập tuyệt đối bằng `ProtectedRoute` ở tầng định tuyến ứng dụng.

## 2. Các yêu cầu Thiết kế Giao diện (UI/UX)
- **Mỹ thuật cao**: Thiết kế theo phong cách hiện đại, sử dụng các hộp thẻ màu trắng, bo góc lớn (`rounded-2xl`), đường viền mảnh sáng màu (`border-gray-200`), đổ bóng nhẹ (`shadow-sm`), phối màu theo bộ nhận diện thương hiệu Quyền Chuyên: màu xanh biển chủ đạo (`#00468B`) và màu cam đất bổ trợ (`#FF6B00`).
- **Trình diễn trực quan (Recharts)**:
  - Sử dụng biểu đồ đường (`LineChart`) hoặc biểu đồ cột (`BarChart`) biểu diễn doanh thu hằng ngày/hằng tháng.
  - Sử dụng biểu đồ cột (`BarChart`) biểu diễn lượng vé bán ra của các tuyến đường hàng đầu.
  - Tích hợp chú giải (`Legend`), lưới tọa độ (`CartesianGrid`), trục (`XAxis`, `YAxis`), và hộp gợi ý dữ liệu (`Tooltip`) được định dạng tiền tệ/vé đầy đủ.
- **Tính toán an toàn trên Giao diện**:
  - Tránh các lỗi chia cho 0. Nếu tổng số lượng ghế bằng 0, tỷ lệ lấp đầy hiển thị là `0%`.
  - Làm tròn tất cả các tỷ lệ phần trăm (Occupancy Rate, Check-in Rate) đến đúng 2 chữ số sau dấu phẩy.
- **Tính năng lọc (Filters UX)**:
  - Chỉ thực hiện gọi API thống kê khi người dùng bấm vào nút "Áp dụng bộ lọc" hoặc nhấp chọn các phím tắt khoảng ngày định sẵn ("Hôm nay", "Tháng này", "7 ngày gần đây").
  - Thực hiện kiểm tra tính hợp lệ khoảng ngày ngay trên giao diện (dateFrom > dateTo) và bật cảnh báo tức thì, không gửi yêu cầu lỗi lên máy chủ backend.
  - Hỗ trợ giới hạn tuyến đường (Limit) từ 1 đến 20, mặc định là 5 nếu trống.
- **Tải dữ liệu tối ưu (Lazy Loading)**:
  - Không tải toàn bộ 5 phân hệ báo cáo cùng một lúc khi mở trang. Chỉ tải thống kê "Tổng quan" ở lần tải trang đầu tiên.
  - Các tab dữ liệu chi tiết còn lại (Doanh thu, Chuyến đi, Vé xe, Tuyến đường hàng đầu) sẽ được nạp dữ liệu trì hoãn (lazy load) khi người dùng nhấp chọn vào tab tương ứng.
  - Duy trì trạng thái bộ lọc và dữ liệu đã nạp của từng tab khi người dùng chuyển đổi qua lại giữa các tab.
