# Tập dữ liệu Kiểm thử Tọa độ thực tế - BT-MAP-001-FE

Dưới đây là danh sách các vec-tơ tọa độ thực địa dùng để chạy thử nghiệm nghiệm thu (UAT) hệ thống bản đồ, bao gồm cả dữ liệu hợp lệ và dữ liệu kiểm thử biên lỗi:

## 1. Dữ liệu Tọa độ Bến xe và Điểm dừng Hợp lệ
Các giá trị tọa độ thực địa đo đạc chính xác tại Việt Nam:

* **Bến xe Mỹ Đình (Hà Nội) - Bến Đi**:
  * Vĩ độ: `21.028511`
  * Kinh độ: `105.804817`
  * Địa chỉ: `Số 20 Phạm Hùng, Mỹ Đình, Nam Từ Liêm, Hà Nội`
* **Bến xe Miền Đông mới (TP. HCM) - Bến Đến**:
  * Vĩ độ: `10.858763`
  * Kinh độ: `106.825124`
  * Địa chỉ: `Số 501 Hoàng Hữu Nam, Long Bình, Thủ Đức, TP. HCM`
* **Bến xe Trung tâm Đà Nẵng - Bến Trung gian**:
  * Vĩ độ: `16.067780`
  * Kinh độ: `108.172280`
  * Địa chỉ: `Tôn Đức Thắng, Hòa Minh, Liên Chiểu, Đà Nẵng`
* **Điểm đón Khách sạn Daewoo (Hà Nội) - Điểm đón dọc đường**:
  * Vĩ độ: `21.029450`
  * Kinh độ: `105.811800`
  * Địa chỉ: `360 Kim Mã, Ngọc Khánh, Ba Đình, Hà Nội`
* **Điểm trả Suối Tiên (TP. HCM) - Điểm trả dọc đường**:
  * Vĩ độ: `10.861210`
  * Kinh độ: `106.802870`
  * Địa chỉ: `Xa lộ Hà Nội, Tân Phú, Thủ Đức, TP. HCM`

---

## 2. Dữ liệu Kiểm thử Trùng lặp / Biên Lỗi (Validation Boundary Data)
Sử dụng các giá trị này để xác minh chức năng chống lỗi đầu vào của các bộ lọc:

| Loại Kiểm Thử | Vĩ độ (Latitude) | Kinh độ (Longitude) | Kết quả mong đợi |
| :--- | :--- | :--- | :--- |
| Biên vĩ độ hợp lệ | `90.000000` | `105.000000` | Cho phép lưu |
| Biên vĩ độ vượt ngưỡng | `90.000001` | `105.000000` | Bị chặn, báo lỗi khoảng vĩ độ |
| Biên kinh độ hợp lệ | `21.000000` | `180.000000` | Cho phép lưu |
| Biên kinh độ vượt ngưỡng | `21.000000` | `180.000001` | Bị chặn, báo lỗi khoảng kinh độ |
| Giá trị âm (Hợp lệ bán cầu Nam) | `-12.046374` | `-77.042793` | Cho phép lưu (Tọa độ Thủ đô Lima, Peru) |
| Giá trị phi số (Ký tự chữ) | `abc` | `105.8048` | Chặn định dạng, yêu cầu nhập số thực |
