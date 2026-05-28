# Blackbox Testcases

| ID | Title | Steps to Reproduce | Expected Result |
|---|---|---|---|
| TC_FE_01 | Bỏ trống field bắt buộc | Mở Add Form -> Bấm Lưu ngay | Hiện lỗi: "Mã tài xế là bắt buộc", "Số điện thoại là bắt buộc"... |
| TC_FE_02 | SĐT sai định dạng | Nhập SĐT `1234567` | Lỗi đỏ: "Số điện thoại không hợp lệ" |
| TC_FE_03 | Email sai định dạng | Nhập email `abc.com` | Lỗi đỏ: "Email không hợp lệ" |
| TC_FE_04 | Ngày GPLX quá khứ | Đặt ngày `01-01-2020` | Lỗi đỏ: "Ngày hết hạn phải trong tương lai" |
| TC_FE_05 | Debounce Search Input | Nhập nhanh "D" "ứ" "c" | Chỉ gọi API duy nhất 1 lần sau 300ms |
| TC_FE_06 | Filter Hạng bằng | Chọn "Hạng D" trong Dropdown | Request query `?licenseClass=D`, list refresh |
| TC_FE_07 | STAFF Disable Action | Login STAFF -> Xem list | Thấy nút Edit xám, trỏ chuột vào báo lỗi quyền |
| TC_FE_08 | Toggle Status | ADMIN -> Bấm icon Nguồn | Hiện hộp thoại Confirm -> Gọi API -> Cập nhật UI |
| TC_FE_09 | Hiển thị Trạng thái chi tiết | Vào Detail Page | Thấy đúng 3 phần, Badges màu chuẩn xanh/xám |
| TC_FE_10 | Pagination Control | Bấm sang Trang 2 | Query Backend `page=1`, UI highlight trang 2 |
