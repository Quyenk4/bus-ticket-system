# 03-impl-plan.md: Kế hoạch triển khai frontend BT-CHECKIN-001-FE

Kế hoạch xây dựng các thành phần React và cấu trúc dữ liệu cho giao diện Soát vé QR Code:

## 1. Thiết lập API Client (`checkInApi.js`)
Sử dụng chung lớp Axios `axiosClient` có sẵn để tự động đính kèm Token JWT từ `localStorage` và xử lý trung tâm lỗi 401/403. Gửi các payload dạng JSON thô.

---

## 2. Quản lý trạng thái quét Camera (`CheckInScannerPage.jsx`)
Sử dụng thư viện `html5-qrcode` tích hợp bên trong React:
- Khai báo một tham chiếu `html5QrcodeRef = useRef(null)` duy nhất để kiểm soát tiến trình bật/tắt camera.
- Thực thi gọi phương thức `.start()` chỉ khi người dùng bấm nút `"Bật Camera quét mã"`.
- Các biến state bao gồm:
  - `cameraActive` (boolean): Theo dõi camera đang chạy hay tắt.
  - `isScanningLocked` (boolean): Ngăn chặn quét lặp.
  - `previewData` (CheckInPreviewResponse): Lưu dữ liệu thông tin xem trước vé.
  - `resultState` (object): Lưu kết quả soát vé cuối cùng (`success: true/false`, `message: text`).

---

## 3. Nhật ký audit logs nâng cao (`CheckInLogsPage.jsx`)
- Sử dụng mô hình lọc áp dụng bộ lọc (Applied Filters) thông qua hai khối state:
  - `searchInput` (dành cho ô nhập liệu tức thì).
  - `appliedFilters` (chứa các tham số thực tế gửi lên Backend khi nhấp nút "Lọc nhật ký").
- Tự động trừ chỉ số trang đi 1 đơn vị trước khi gửi lên API để khớp với cơ chế trang 0-based của Spring Data JPA.
- Thiết kế màu sắc badge pill nhất quán:
  - `SUCCESS` -> Xanh lá (`bg-green-100 text-green-800`).
  - `FAILED` -> Đỏ (`bg-red-100 text-red-800`).
