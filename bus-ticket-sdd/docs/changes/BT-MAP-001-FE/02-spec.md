# Đặc tả Chức năng và Ràng buộc Nghiệp vụ - BT-MAP-001-FE

## 1. Cơ chế Hoạt động của Bản đồ Tương tác
Hệ thống bản đồ được xây dựng dựa trên nền tảng **Leaflet** kết hợp với nguồn bản đồ miễn phí **OpenStreetMap**. Các chức năng tương tác tiêu chuẩn bao gồm:
* Phóng to/Thu nhỏ (Zoom In/Out) thông qua nút bấm góc trên bên trái hoặc con lăn chuột (scrollWheelZoom được vô hiệu hóa mặc định để tránh cản trở cuộn trang của người dùng).
* Di chuyển bản đồ (Pan/Drag) bằng cách giữ chuột trái kéo thả.
* Xem chi tiết điểm ghim: Khi click chuột vào các Marker, một bong bóng thông tin (Popup) sẽ hiển thị chi tiết tên địa điểm và địa chỉ tương ứng.

---

## 2. Quy tắc Nhập liệu & Validation Tọa độ địa lý
Để đảm bảo dữ liệu gửi lên máy chủ luôn chuẩn xác, hệ thống Frontend thực thi các quy tắc xác thực nghiêm ngặt tại các form biểu mẫu ([StationFormModal](file:///c:/Doan/bus-ticket-fe/src/pages/internal/stations/components/StationFormModal.jsx) và [PointFormModal](file:///c:/Doan/bus-ticket-fe/src/pages/internal/stations/components/PointFormModal.jsx)):

### 2.1. Giới hạn Phạm vi Tọa độ (Range Validations)
* **Vĩ độ (Latitude)**: Phải thuộc khoảng từ `-90.0` đến `90.0` độ (chuẩn WGS84 toàn cầu).
  * Thông báo lỗi nếu vi phạm: `"Vĩ độ phải nằm trong khoảng từ -90 đến 90"`
* **Kinh độ (Longitude)**: Phải thuộc khoảng từ `-180.0` đến `180.0` độ.
  * Thông báo lỗi nếu vi phạm: `"Kinh độ phải nằm trong khoảng từ -180 đến 180"`

### 2.2. Quy tắc Hiện diện theo Cặp (Pair Presence Logic)
Không cho phép lưu trữ nửa vời tọa độ. Người dùng có thể để trống cả hai trường tọa độ (bản đồ sẽ rơi vào trạng thái trống), nhưng nếu đã nhập một trường thì bắt buộc phải nhập trường còn lại:
* Nếu nhập `latitude` nhưng `longitude` để trống => Báo lỗi: `"Cần nhập đầy đủ cả Vĩ độ và Kinh độ"`
* Nếu nhập `longitude` nhưng `latitude` để trống => Báo lỗi: `"Cần nhập đầy đủ cả Vĩ độ và Kinh độ"`

---

## 3. Bản đồ Lộ trình Tuyến đường & Chuyến xe
### 3.1. Tính toán Tầm nhìn Bản đồ Tự động (Dynamic fitBounds)
Bản đồ không sử dụng một vị trí trung tâm cố định. Một thành phần con đặc biệt `<ChangeView />` trong React Leaflet sẽ theo dõi danh sách các điểm ghim hoạt động:
* Nếu chỉ có **1 điểm ghim**: Bản đồ sẽ di chuyển trung tâm về điểm đó và đặt mức thu phóng (zoom) là `15`.
* Nếu có **nhiều điểm ghim** (ví dụ 2 bến xe hoặc 10 điểm đón/trả): Bản đồ sẽ tự động tính toán hình bao chữ nhật nhỏ nhất chứa toàn bộ các điểm này và thực thi hàm `map.fitBounds(bounds, { padding: [40, 40] })` để đảm bảo tất cả các điểm đều hiển thị rõ ràng trên màn hình của người điều hành.

### 3.2. Hệ thống Chú giải Điểm ghim thương hiệu (Color-coded Markers)
Để phân biệt nhanh chóng ý nghĩa các điểm ghim, hệ thống xây dựng các SVG Marker có mã màu phân loại riêng:
1. **Bến xe khởi hành (Departure Station)**: Mã màu `#00468B` (Xanh dương thương hiệu Quyền Chuyên).
2. **Bến xe kết thúc (Arrival Station)**: Mã màu `#FF6B00` (Cam/Vàng nổi bật biểu thị đích đến).
3. **Điểm đón khách (Pickup Point)**: Mã màu `#10B981` (Xanh lá cây ngọc biểu thị đón).
4. **Điểm trả khách (Dropoff Point)**: Mã màu `#06B6D4` (Xanh ngọc lam biểu thị trả).

---

## 4. Trạng thái Trống An toàn (Safe Empty Fallback)
Nếu dữ liệu tọa độ của Bến xe hoặc Tuyến đường/Chuyến xe bị thiếu (chưa cập nhật tọa độ hoặc lỗi nhập liệu từ trước):
* Bản đồ Leaflet sẽ **không được khởi tạo** để tránh lỗi crash hoặc ngoại lệ hiển thị trên màn hình.
* Thay vào đó, một khối thông tin (Card) màu xám trung tính, thiết kế tối giản hiện đại sẽ xuất hiện với biểu tượng `MapPinOff` (Lucide React) cùng thông điệp thân thiện bằng tiếng Việt:
  > `"Chưa có tọa độ bản đồ - Vui lòng nhập vĩ độ và kinh độ hợp lệ để kích hoạt bản đồ hiển thị."`
