# Kế hoạch Kiểm thử Hệ thống - BT-MAP-001

Tài liệu này vạch ra chiến lược và kế hoạch kiểm thử chất lượng cho các chức năng bản đồ mới được tích hợp.

---

## 1. Phương pháp & Chiến lược Kiểm thử

### 1.1. Kiểm thử Tự động (Automated Unit Testing)
* **Mục tiêu**: Đảm bảo tất cả các quy tắc chuyển đổi chuỗi, tạo liên kết và chặn dữ liệu lệch cặp hoạt động chính xác mà không gặp bất kỳ lỗi logic nào.
* **Tệp tin kiểm thử**:
  * `MapUrlHelperTest.java` — Kiểm tra lớp tiện ích (chuyển đổi chuỗi, âm/dương, rỗng).
  * `StationServiceMapTest.java` — Kiểm tra lớp nghiệp vụ với kho lưu trữ giả lập Mockito (chặn lỗi bến xe thiếu tọa độ).

### 1.2. Kiểm thử Tích hợp và Hợp đồng API (Integration/API Testing)
* **Mục tiêu**: Xác thực rằng dữ liệu JSON đầu ra của API bến xe và điểm đón/trả hiển thị tọa độ định dạng chuẩn (không chứa số mũ viết tắt) và các yêu cầu REST hoạt động trơn tru.
* **Công cụ**: Sử dụng Postman / curl gọi trực tiếp các điểm cuối HTTP.

---

## 2. Các Trường hợp Kiểm thử Trọng tâm (Test Cases)

### TC-01: Định dạng Google Maps URL chính xác
* **Đầu vào**: Vĩ độ = `16.0677800`, Kinh độ = `108.2208300`.
* **Kết quả mong đợi**: Đường dẫn được tạo ra khớp chính xác với `https://www.google.com/maps?q=16.0677800,108.2208300` (dấu chấm thập phân chuẩn, không khoảng trắng, không định dạng cục bộ).

### TC-02: Kiểm thử tọa độ Âm (Nam/Tây Bán cầu)
* **Đầu vào**: Vĩ độ = `-12.3456789`, Kinh độ = `-110.1234567`.
* **Kết quả mong đợi**: Đường dẫn được tạo ra chính xác: `https://www.google.com/maps?q=-12.3456789,-110.1234567`.

### TC-03: Kiểm thử xử lý Tọa độ rỗng (Null Handling)
* **Đầu vào**: Vĩ độ = `null`, Kinh độ = `null`.
* **Kết quả mong đợi**: Giá trị `mapUrl` trả về `null` thay vì ném ra lỗi hoặc phát sinh chuỗi liên kết hỏng.

### TC-04: Xác thực ràng buộc cặp tọa độ (Pair Logic Check)
* **Đầu vào**: Vĩ độ = `16.0677800`, Kinh độ = `null`.
* **Kết quả mong đợi**: Hệ thống chặn lại và ném ra lỗi `IllegalArgumentException` kèm thông báo: `"Nếu nhập tọa độ, cả Vĩ độ (Latitude) và Kinh độ (Longitude) đều phải được cung cấp."`
