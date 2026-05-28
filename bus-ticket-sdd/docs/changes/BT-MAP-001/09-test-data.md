# Dữ liệu Kiểm thử Tọa độ chuẩn - BT-MAP-001

Danh sách các tập dữ liệu vị trí dùng để kiểm thử tính năng định vị địa lý.

---

## 1. Dữ liệu Bến xe Kiểm thử Hợp lệ

| Mã Bến | Tên Bến | Tỉnh thành | Địa chỉ thực tế | Vĩ độ (Latitude) | Kinh độ (Longitude) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **BX-MDONG** | Bến xe Miền Đông | Hồ Chí Minh | 292 Đinh Bộ Lĩnh, Bình Thạnh | `10.8122000` | `106.7121000` |
| **BX-MTAY** | Bến xe Miền Tây | Hồ Chí Minh | 395 Kinh Dương Vương, Bình Tân | `10.7412000` | `106.6083000` |
| **BX-TTDN** | Bến xe Trung tâm Đà Nẵng | Đà Nẵng | Tôn Đức Thắng, Hòa Minh | `16.0612000` | `108.1724000` |
| **BX-MD** | Bến xe Mỹ Đình | Hà Nội | 20 Phạm Hùng, Mỹ Đình 2 | `21.0282000` | `105.7784000` |

---

## 2. Dữ liệu Điểm đón / Trả khách Kiểm thử Hợp lệ

| Tên Điểm | Thuộc bến xe | Vĩ độ (Latitude) | Kinh độ (Longitude) | Kết quả Google Maps URL mong muốn |
| :--- | :--- | :--- | :--- | :--- |
| **Cổng 1 Bến Miền Đông** | BX-MDONG | `10.8122500` | `106.7121500` | `https://www.google.com/maps?q=10.8122500,106.7121500` |
| **Bãi đỗ số 3 Mỹ Đình** | BX-MD | `21.0282500` | `105.7784500` | `https://www.google.com/maps?q=21.0282500,105.7784500` |

---

## 3. Dữ liệu Tọa độ không hợp lệ (Dùng cho kiểm thử chặn lỗi)

* **Bộ tọa độ hỏng biên**:
  * Vĩ độ = `95.0000000` (Lỗi: Vượt quá biên dương `90.0`).
  * Kinh độ = `-185.0000000` (Lỗi: Vượt quá biên âm `-180.0`).
* **Bộ tọa độ lệch cặp**:
  * Vĩ độ = `10.8122000`, Kinh độ = `null` (Lỗi: Thiếu kinh độ).
  * Vĩ độ = `null`, Kinh độ = `106.7121000` (Lỗi: Thiếu vĩ độ).
