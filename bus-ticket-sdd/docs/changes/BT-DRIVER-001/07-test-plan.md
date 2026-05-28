# 07 - Kế Hoạch Kiểm Thử (Test Plan)

Chiến lược kiểm thử được vạch ra nhằm đảm bảo chất lượng, mức độ tin cậy và sự tuân thủ các quy tắc nghiệp vụ khắt khe đối với hồ sơ tài xế.

## 1. Phạm Vi Unit Test (Unit Test Scope)
Chạy bộ test giả lập dữ liệu (Mockito) thông qua `DriverServiceTest.java`. Mục tiêu tập trung kiểm tra business logic ở Service layer:
- **Duplicate Logic**: Mock tình huống tồn tại Số điện thoại hoặc Số bằng lái trong DB để đảm bảo hàm quăng ra lỗi `DRIVER_PHONE_ALREADY_EXISTS` và `DRIVER_LICENSE_ALREADY_EXISTS`.
- **Validation**: Đẩy giả lập ngày hết hạn bằng lái ở thì Quá khứ, hệ thống bắt buộc bắt được và quăng ra `INVALID_LICENSE_EXPIRY_DATE`.
- **Toggle Methods**: Giả lập việc thay đổi `Status` và `Availability` để đảm bảo field `deletedAt` ghi đè logic chính xác (Xóa `null` hoặc gán thời gian hiện tại).

## 2. Phạm Vi API Test (API Test Scope)
Sử dụng Postman / Swagger UI để xác minh:
- Khả năng Insert / Update database thành công khi nhận request có dữ liệu hợp lệ.
- Phân trang, Search và Lọc từ danh sách: Chắc chắn các truy vấn có truyền params thực thi không ném ra lỗi Query.

## 3. Phạm Vi Ủy Quyền & Xác Thực (Authorization Scope)
Đăng nhập 2 phiên riêng biệt (Token của Role ADMIN và Token của Role STAFF).
- STAFF: Call thử API `POST /api/v1/drivers`, mong muốn nhận HTTP Status `403 Forbidden`.
- ADMIN: Call `POST /api/v1/drivers`, mong muốn nhận HTTP Status `201 Created` / `200 OK`.

## 4. Kiểm Thử Cơ Chế Seeder (Seeder Verification)
- Khởi động DB rỗng. Enable thuộc tính config `app.seed.enabled=true`. Verify DB đã import thành công 10 user giả lập.
- Restart lại DB. Verify console log thông báo "Drivers already exist. Skipping seed" (tránh insert dữ liệu nhân bản).
- Chỉnh config `app.seed.enabled=false`. Xóa DB. Restart lại server. Khẳng định bảng Driver vẫn rỗng hoàn toàn (đảm bảo Seeder không tự kích hoạt bừa bãi).
