# Kế hoạch Triển khai Chi tiết - BT-MAP-001-FE

## 1. Thiết lập Thư viện & CSS Leaflet
* Chạy lệnh cài đặt an toàn:
  ```powershell
  npm install leaflet react-leaflet --legacy-peer-deps
  ```
* Nạp tệp kiểu dáng CSS của Leaflet tại tệp cấu hình cốt lõi của ứng dụng React Vite [App.jsx](file:///c:/Doan/bus-ticket-fe/src/App.jsx) để kích hoạt hiển thị:
  ```javascript
  import "leaflet/dist/leaflet.css";
  ```

---

## 2. Phát triển Các Thành phần Bản đồ Cốt lõi
### 2.1. Thành phần [MapPreview.jsx](file:///c:/Doan/bus-ticket-fe/src/components/map/MapPreview.jsx)
Thành phần được lập trình để tương thích tốt với Hydration và Server Side Rendering (SSR) bằng cách sử dụng Client-safe Dynamic Imports thông qua `import()` bất đồng bộ trong tầm kiểm soát của biến môi trường `window`:
```javascript
let MapContainer, TileLayer, Marker, Popup, useMap, L;
if (typeof window !== 'undefined') {
  const leaflet = await import('leaflet');
  L = leaflet.default || leaflet;
  const reactLeaflet = await import('react-leaflet');
  MapContainer = reactLeaflet.MapContainer;
  TileLayer = reactLeaflet.TileLayer;
  Marker = reactLeaflet.Marker;
  Popup = reactLeaflet.Popup;
  useMap = reactLeaflet.useMap;
}
```
* Custom SVG Marker được đưa vào thông qua hàm `getMarkerIcon(type)` trả về thực thể `L.divIcon` của Leaflet:
  ```javascript
  const markerHtml = `
    <svg width="28" height="38" viewBox="0 0 24 36" fill="none" xmlns="http://www.w3.org/2000/svg"...>
      <path d="..." fill="${color}"/>
    </svg>
  `;
  ```

### 2.2. Thành phần [MapLocationFields.jsx](file:///c:/Doan/bus-ticket-fe/src/components/map/MapLocationFields.jsx)
Cung cấp cụm điều khiển biểu mẫu gồm 3 trường nhập liệu:
* **Địa chỉ (address)**: Input văn bản bình thường.
* **Vĩ độ (latitude)**: Input dạng văn bản hoặc số, tự động chuyển đổi sang số thực thập phân để xác thực.
* **Kinh độ (longitude)**: Tương tự vĩ độ.

### 2.3. Thành phần [OpenMapButton.jsx](file:///c:/Doan/bus-ticket-fe/src/components/map/OpenMapButton.jsx)
Tạo nút điều hướng thông minh. Khi người dùng click chuột, hệ thống sẽ mở ra một tab mới hiển thị đúng vị trí bến xe trên Google Maps thông qua đường dẫn chuẩn hóa không chứa khoảng trắng:
`https://www.google.com/maps?q={latitude},{longitude}`

---

## 3. Tích hợp Bản đồ vào Các Trang Giao diện
### 3.1. Trang Chi tiết Bến xe ([StationDetailPage.jsx](file:///c:/Doan/bus-ticket-fe/src/pages/internal/stations/StationDetailPage.jsx))
* Sử dụng bố cục lưới 3 cột trên màn hình máy tính (`lg:grid-cols-3`):
  * 2 cột bên trái dành cho tabs "Điểm đón" và "Điểm trả".
  * 1 cột bên phải dành riêng cho bản đồ tương tác hiển thị Bến xe.
* Tách biệt logic tải dữ liệu bến xe và danh sách điểm đón/trả để tối ưu hóa thời gian hiển thị giao diện.

### 3.2. Trang Chi tiết Tuyến đường ([RouteDetailPage.jsx](file:///c:/Doan/bus-ticket-fe/src/pages/internal/routes/RouteDetailPage.jsx))
* Tổng hợp thông tin từ `route` để tạo danh sách điểm ghim `routeMarkers`.
* Nhúng bản đồ `<MapPreview markers={routeMarkers} height="320px" />` nằm ngay dưới phần bảng thông tin chi tiết bến đi và bến đến.

### 3.3. Trang Chi tiết Chuyến xe ([TripDetailPage.jsx](file:///c:/Doan/bus-ticket-fe/src/pages/internal/trips/TripDetailPage.jsx))
* Trong hàm nạp thông tin `fetchTripDetails()`, sau khi lấy được `trip`, tiến hành gọi API lấy thêm thông tin của Tuyến đường (để có tọa độ bến đi/bến đến), đồng thời gọi API lấy danh sách các điểm đón tại bến đi và điểm trả tại bến đến.
* Ghép toàn bộ dữ liệu hợp lệ vào mảng `tripMarkers` để hiển thị trên bản đồ.
* Thêm khối giải thích Chú giải (Legend) màu sắc trực tiếp dưới bản đồ để tối ưu hóa UX.
