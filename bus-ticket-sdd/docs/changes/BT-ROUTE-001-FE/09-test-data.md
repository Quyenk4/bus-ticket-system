# Dữ Liệu Kiểm Thử Mẫu (Test Data)

Sử dụng các bộ dữ liệu mẫu sau để thực hiện kiểm thử trên môi trường UI:

## 1. Dữ liệu Bến xe Hoạt động (Station list - active = true)
- **Bến A:** ID `1`, Tên `"Bến Xe Miền Đông"`, Tỉnh `"TP. Hồ Chí Minh"`
- **Bến B:** ID `2`, Tên `"Bến Xe Đà Lạt"`, Tỉnh `"Lâm Đồng"`
- **Bến C:** ID `3`, Tên `"Bến Xe Nha Trang"`, Tỉnh `"Khánh Hòa"`
*(Lưu ý: Chỉ các bến xe trên mới hiển thị trong dropdown chọn của Form modal)*

## 2. Các Tuyến Đường Kiểm Thử
- **Tuyến 1 (Hợp lệ):**
  - Mã tuyến: `SG-DL-01`
  - Tên tuyến: `"Sài Gòn - Đà Lạt"`
  - Bến đi: `1` (Miền Đông), Bến đến: `2` (Đà Lạt)
  - Khoảng cách: `310` km, Thời gian: `360` phút (6 giờ)
- **Tuyến 2 (Hợp lệ):**
  - Mã tuyến: `SG-NT-01`
  - Tên tuyến: `"Sài Gòn - Nha Trang"`
  - Bến đi: `1` (Miền Đông), Bến đến: `3` (Nha Trang)
  - Khoảng cách: `430` km, Thời gian: `480` phút (8 giờ)
