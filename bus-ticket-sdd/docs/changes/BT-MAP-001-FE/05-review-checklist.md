# Danh mục Đánh giá Chất lượng Giao diện - BT-MAP-001-FE

Danh sách các tiêu chuẩn chất lượng UI/UX và kỹ thuật lập trình đã được tự kiểm tra và đáp ứng đầy đủ:

## 1. Tiêu chuẩn Thẩm mỹ & Giao diện (UI/UX Review)
* [x] **Không chồng chéo thông tin (Layout Safety)**: Bản đồ Leaflet được giới hạn chiều cao chính xác (`280px` tại trang chi tiết bến xe và chuyến đi, `320px` tại trang chi tiết tuyến đường).
* [x] **Trạng thái Trống Hoàn hảo (Empty States)**: Khi bến xe chưa cập nhật tọa độ, màn hình hiển thị thẻ thông báo xám lịch sự kèm icon `MapPinOff` thay vì hiển thị bản đồ trống trơn hay crash giao diện.
* [x] **Chú giải Rõ ràng (Legend UI)**: Bản đồ chuyến xe hiển thị bảng màu sắc chú thích rõ nét để người quản trị phân biệt ngay lập tức giữa bến chính, điểm đón dọc đường và điểm trả khách.
* [x] **Mượt mà Cuộn trang (Scroll Wheel Off)**: Thiết lập thuộc tính `scrollWheelZoom={false}` trên tất cả các thẻ `<MapContainer>` của Leaflet để ngăn chặn hành vi cuộn chuột phóng to bản đồ ngoài ý muốn khi người dùng đang lướt xem thông tin trang web.

---

## 2. Tiêu chuẩn Đóng gói mã nguồn & Hiệu suất (Performance & Compilation)
* [x] **An toàn khi đóng gói (Production Packaging)**: Không sử dụng liên kết tương đối đến thư mục chứa ảnh biểu tượng mặc định của Leaflet vốn hay bị Vite băm nhỏ (hash) tên file làm mất kết nối. Thay thế bằng các mã SVG nhúng trực tiếp dạng HTML.
* [x] **Dynamic Import & Hydration Safety**: Ngăn chặn lỗi biên dịch hiển thị trên môi trường Server Side (lỗi `"window is not defined"`) bằng cách sử dụng Client-safe Dynamic Imports thông qua `import()` bất đồng bộ kết hợp kiểm tra sự hiện diện của đối tượng `window`.
* [x] **Không rò rỉ bộ nhớ (Memory Leak Prevention)**: Bản đồ tương tác chỉ khởi tạo và gắn kết (mount) khi tệp cấu hình phía máy khách hoàn tất tải tài nguyên (`mounted === true`).

---

## 3. Tiêu chuẩn Kiểm xác biểu mẫu (Form Validations)
* [x] **Độ chính xác tọa độ (Coordinate Precision)**: Chấp nhận số thực thập phân phù hợp với kiểu dữ liệu `BigDecimal` phía backend, cho phép quản lý chi tiết vị trí bến xe cực kỳ chính xác.
* [x] **Logic Validation đồng bộ (Strict Bounds & Pair Checking)**: Thực thi đầy đủ bộ quy tắc chặn vĩ độ `[-90, 90]` và kinh độ `[-180, 180]`, kết hợp bắt lỗi nếu người dùng điền thiếu nửa cặp tọa độ.
