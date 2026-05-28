# Báo cáo Kết quả Kiểm thử Frontend - BT-MAP-001-FE

Báo cáo chi tiết kết quả chạy thử nghiệm biên dịch, đóng gói tài nguyên và xác thực tương tác trên giao diện:

## 1. Kết quả Biên dịch & Đóng gói Production (Production Build Outcome)
* **Câu lệnh thực thi**: `npm run build`
* **Môi trường chạy**: Windows PowerShell, Node.js v20.x, Vite v8.x, Rolldown Bundler.
* **Thời gian hoàn thành**: 4.77 giây
* **Kết quả**: **Thành công 100% (BUILD SUCCESS)**
* **Phân tích kích thước tài nguyên (Chunk Splits)**:
  * Tệp kiểu dáng CSS chính: `dist/assets/index-Bai1tTVA.css` (115.74 kB) - Hoàn thành nạp kiểu CSS Leaflet và các icon Lucide mượt mà.
  * Tệp mã nguồn Leaflet: `dist/assets/leaflet-src-NsCrX8Za.js` (148.80 kB) - Được tách riêng biệt (code-splitting) để giảm dung lượng tải trang ban đầu.
  * Tệp gói JavaScript ứng dụng chính: `dist/assets/index-ClpuaJtB.js` (1,723.36 kB) - Biên dịch thành công không chứa bất kỳ lỗi cú pháp JSX hay tham chiếu import nào.

---

## 2. Kết quả Xác thực Biểu mẫu Nhập liệu (Form Validation Checks)
* **Bộ xác thực vĩ độ/kinh độ**: Hoạt động hoàn hảo trên cả `StationFormModal` và `PointFormModal`. Hệ thống bắt được định dạng phi số, giá trị ngoài khoảng WGS84 và hiển thị chính xác các câu cảnh báo tiếng Việt thân thiện.
* **Bộ xác thực cặp tọa độ**: Ngăn chặn thành công 100% các hành vi lưu form khi chỉ cung cấp một nửa tọa độ (vĩ độ có nhưng kinh độ trống, hoặc kinh độ có nhưng vĩ độ trống), ép buộc điều hành viên phải nhập hoàn chỉnh cả cặp để đảm bảo chất lượng cơ sở dữ liệu.

---

## 3. Khả năng Hiển thị Bản đồ Tương tác thực tế
* **Khởi tạo và Ghim Marker**: Vị trí các Bến xe và Điểm đón/trả hiển thị chính xác, Popup bong bóng hiện đúng tên địa chỉ bến xe khi nhấp chuột.
* **Độ mượt mà tương tác di động**: Bản đồ co giãn tự động tốt trên các tỷ lệ màn hình (Responsive Viewport). Khi nhấp menu trên điện thoại di động, thanh Sidebar Drawer tự động đóng sập mượt mà, không đè lấp lên khung hình Leaflet.
* **Mở rộng Google Maps**: Thử nghiệm chuyển tiếp liên kết mở đúng tọa độ bến xe Mỹ Đình và bến xe Miền Đông mới trên tab trình duyệt Google Maps hoàn hảo.
