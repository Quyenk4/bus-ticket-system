# Tài liệu Đặc tả Giao diện & Luồng xử lý (UI & Process Specifications)
# Mã Yêu cầu: BT-TICKET-001-FE - Quản lý Vé Xe phía Frontend

Tài liệu này đặc tả chi tiết giao diện người dùng (UI), các thành phần tương tác (UX), màu sắc trạng thái đồng bộ, thiết kế bản in vé xe và luồng xử lý dữ liệu chi tiết của phân hệ Quản lý Vé Xe điện tử.

---

## 1. Giao diện Danh sách Vé Xe (TicketListPage)

### 1.1. Bố cục và Bộ lọc tìm kiếm
- **Thanh tìm kiếm chính**:
  - Placeholder: `"Tìm mã vé, booking, hành khách, ghế..."`
  - Hỗ trợ tìm kiếm theo từ khóa liên quan đến: mã vé, mã đặt vé (booking), tên hành khách, số ghế.
- **Các bộ lọc bổ sung (Applied-Filters)**:
  - **Trạng thái vé**: dropdown lựa chọn (`ISSUED`, `CHECKED_IN`, `CANCELLED`).
  - **Mã UUID Booking**: Nhập chính xác mã UUID để lọc các vé thuộc về booking đó.
  - **Số điện thoại khách hàng**: Tìm kiếm chính xác hoặc gần đúng theo số điện thoại hành khách.
  - **Bộ lọc khoảng thời gian khởi hành**: Chọn ngày khởi hành từ ngày (`departureDateFrom`) đến ngày (`departureDateTo`). Hai tham số này được định dạng an toàn về dạng `yyyy-MM-ddT00:00:00` và `yyyy-MM-ddT23:59:59` trước khi gửi lên API để tránh lệch múi giờ.

### 1.2. Bảng dữ liệu vé (Table)
- Hiển thị danh sách vé xe với các cột:
  - **Mã vé**: Phông monospace, in đậm, màu chính của hệ thống.
  - **Mã Booking**: Liên kết dạng text dẫn tới trang chi tiết booking liên quan.
  - **Hành khách & Số điện thoại**: Thông tin liên lạc của khách.
  - **Tuyến đường & Chuyến xe**: Tóm tắt chuyến xe của vé.
  - **Ghế**: Hiển thị nổi bật số ghế bằng nhãn nền xanh dương nhạt (`bg-blue-50 text-blue-700 font-bold`).
  - **Giá vé**: Định dạng tiền tệ màu đỏ nổi bật (`text-red-600 font-bold`).
  - **Trạng thái**: Nhãn trạng thái chuẩn hóa.
  - **Giờ khởi hành**: Định dạng thời gian Việt Nam (`DD/MM/YYYY HH:mm:ss`).
  - **Thao tác**: Nút "Xem" dẫn hướng sang trang chi tiết vé `/internal/admin/tickets/:id`.

---

## 2. Giao diện Chi tiết Vé Xe (TicketDetailPage)

Giao diện chi tiết vé xe được chia thành cấu trúc 2 cột linh hoạt:
- **Cột Trái (Main Content)**:
  - **Khối 1: Thông tin chuyến xe**: Tuyến đường, mã chuyến xe, thời gian khởi hành (nổi bật, phông chữ lớn, màu hệ thống), thời gian dự kiến đến, xe vận hành (tên xe + biển số) và tên tài xế lái chính.
  - **Khối 2: Thông tin hành khách**: Họ tên hành khách, số điện thoại, vị trí ghế đặt (kích thước lớn, màu đậm) và giá vé thanh toán (màu đỏ đậm).
- **Cột Phải (Side Content)**:
  - **Khối 3: Mã QR Điện tử**: 
    - Hiển thị hình ảnh mã QR (dạng khung đồ họa SVG thực tế để demo).
    - Chuỗi payload thực tế của mã QR (`qrCode`) được hiển thị trong khung xám, phông monospace cỡ chữ nhỏ (`font-mono text-xs bg-gray-100 rounded-md p-2`), tự động xuống hàng (`break-all`) để đảm bảo nhân viên có thể đối chiếu chuỗi thô khi máy quét lỗi.
  - **Khối 4: Thông tin Booking liên quan**: Liên kết trực tiếp tới trang chi tiết đặt vé và thời gian ghi nhận check-in/hủy vé cụ thể nếu có.

---

## 3. Đặc tả Thiết kế Vé In ấn (Print Ticket Layout)

Hệ thống sử dụng kỹ thuật Dynamic Print CSS với thẻ `@media print` lồng trực tiếp để thực thi in ấn cục bộ thông qua nút **"In vé"** gọi lệnh `window.print()` của trình duyệt.

### 3.1. Các thành phần bị ẩn khi in (CSS `@media print`)
Khi người dùng thực hiện in vé, tất cả các thành phần hành chính và bố cục quản trị xung quanh sẽ bị ẩn hoàn toàn để tiết kiệm giấy và giữ đúng giao diện thẻ vé vật lý:
- Thanh menu bên hông (Sidebar)
- Thanh điều hướng trên đầu (Navbar)
- Các nút hành động (Check-in, Hủy vé, In vé, Quay lại)
- Thanh đường dẫn Breadcrumbs
- Các thông báo banner cảnh báo lỗi/thành công

### 3.2. Bố cục Thẻ Vé Vật lý (Printable Card)
Thẻ vé in ấn được thiết kế chân thực, gọn gàng trong khổ giấy hẹp (chiều rộng tối đa `420px`), bao gồm:
- **Project/Company Logo Placeholder**: Khối tiêu đề in đậm `"QUYỀN CHUYÊN BUS"`, kèm dòng chữ phụ `"HỆ THỐNG VÉ XE ĐIỆN TỬ"` được gạch chân bằng nét kẻ đen dày.
- **Tiêu đề trung tâm**: Dòng chữ `"VÉ XE ĐIỆN TỬ"` in hoa, căn giữa, in đậm và giãn chữ (`text-center tracking-wide font-bold uppercase`).
- **Khung thông tin emphasized**:
  - **Số ghế**: Được in cực lớn (`text-3xl font-black`) ở cột bên trái của khu vực trung tâm.
  - **Mã vé xe**: In font chữ monospace in đậm nổi bật ở cột bên phải.
  - **Thời gian khởi hành**: In cỡ chữ lớn, in đậm nổi bật ngay dưới mã vé để hành khách dễ dàng quan sát giờ xe chạy.
- **Đường kẻ phân cách (Divider lines)**: Sử dụng các đường viền nét đứt (`border-dashed border-black`) mô phỏng đường xé của vé giấy truyền thống.
- **Mã QR và Chuỗi thô**: Khung chứa ảnh mã QR mini căn giữa, kèm chuỗi payload text chữ siêu nhỏ (`text-[8px] font-mono break-all`) và bản quyền thương hiệu ở chân vé.

---

## 4. Hệ thống Màu sắc và Huy hiệu Trạng thái Đồng bộ (Badge Consistency)

Màu sắc của các trạng thái vé được đồng bộ hóa tuyệt đối với hệ thống Booking, Payment và Trip:

| Trạng thái (Code) | Nhãn hiển thị | Màu nền (Tailwind) | Màu chữ (Tailwind) | Trực quan (Ví dụ) |
| :--- | :--- | :--- | :--- | :--- |
| **ISSUED** | Đã phát hành | `bg-blue-100` | `text-blue-800` | ![Blue Badge](https://img.shields.io/badge/ISSUED-Đã%20phát%20hành-blue) |
| **CHECKED_IN** | Đã check-in | `bg-green-100` | `text-green-800` | ![Green Badge](https://img.shields.io/badge/CHECKED_IN-Đã%20check--in-green) |
| **CANCELLED** | Đã hủy | `bg-gray-100` | `text-gray-700` | ![Gray Badge](https://img.shields.io/badge/CANCELLED-Đã%20hủy-gray) |

---

## 5. Kiểm soát Trạng thái Rỗng và Trạng thái Tải dữ liệu (Empty & Loading States)

### 5.1. Trạng thái Tải dữ liệu (Loading States)
- **Danh sách vé**: Khi đang tải dữ liệu từ API, bảng hiển thị 5 dòng Skeleton loading giả lập cấu trúc thật (chuyển động mượt mà `animate-pulse`) để tránh nhấp nháy giao diện.
- **Chi tiết vé**: Hiển thị bộ khung xương Skeleton cho toàn bộ bố cục 2 cột. Các nút hành động (Check-in, Hủy vé) tự động bị vô hiệu hóa (`disabled`) và đổi opacity trong quá trình API xử lý (`actionLoading === true`) để chốngDouble Submit.
- **Chi tiết đặt vé**: Bảng vé và danh sách thanh toán hiển thị Spinner xoay tròn nhỏ hoặc text trạng thái tải riêng biệt.

### 5.2. Trạng thái rỗng (Empty States)
- **Tìm kiếm không có kết quả**: Hiển thị hình ảnh biểu tượng vé mờ nhạt và thông báo thân thiện: `"Chưa có vé nào"`.
- **Booking PAID nhưng chưa phát hành vé**: Hiển thị cảnh báo màu vàng nổi bật: `"Booking đã thanh toán nhưng chưa có vé được phát hành."` kèm theo nút bấm kích hoạt quy trình phát hành lại vé `"Phát hành lại vé"`.
