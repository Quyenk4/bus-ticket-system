# Ca Kiểm thử Hộp đen (Blackbox Testcases)

| ID | Kịch bản Test | Dữ liệu đầu vào | Kết quả mong đợi |
|---|---|---|---|
| TC_BUS_01 | Tạo xe khách mới hợp lệ (Xe Ghế ngồi) | valid token (ADMIN), body {code: "B01", busType: "SEAT", seatCount: 40...} | 201 Created. Các ghế A01 -> A40 được tự động sinh. |
| TC_BUS_02 | STAFF cố gắng tạo xe khách | valid token (STAFF) | 403 Forbidden. |
| TC_BUS_03 | Tạo xe khách trùng mã | valid token (ADMIN), body {code: "B01"} đã tồn tại | 400 Bad Request, Code DUPLICATE_BUS_CODE. |
| TC_BUS_04 | Tạo xe khách biển số sai định dạng | valid token (ADMIN), code: "B@1" | 400 Bad Request (Validation failed). |
| TC_BUS_05 | Cập nhật thông tin xe khách cơ bản | valid token (ADMIN), PUT id, đổi tên xe | 200 OK. Thông tin xe đổi, ghế giữ nguyên. |
| TC_BUS_06 | Xem chi tiết xe khách (STAFF) | valid token (STAFF) | 200 OK. |
| TC_BUS_07 | Vô hiệu hóa xe khách (Xóa mềm) | valid token (ADMIN), PATCH status?active=false | 200 OK. Xe và toàn bộ ghế cập nhật active=false và deletedAt != null. |
| TC_BUS_08 | Xem danh sách xe khách | valid token (ADMIN/STAFF) | 200 OK. Phân trang đúng và lọc theo `active` chính xác. |
