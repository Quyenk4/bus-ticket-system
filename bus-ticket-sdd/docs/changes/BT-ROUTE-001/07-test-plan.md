# Kế hoạch Kiểm thử (Test Plan)

## 1. Kiểm thử Biên dịch & Kiểm thử tự động (Compilation & Automated Tests)
- Đảm bảo ứng dụng biên dịch sạch bằng Maven (`mvn clean compile`).
- Chạy các integration/unit test suite hiện có của hệ thống (`mvn test`).

## 2. Kiểm thử API (API Contract Testing)
- Kiểm tra các endpoint RESTful tuân thủ tiêu chuẩn và trả về `ApiResponse<T>` chuẩn hóa.
- Kiểm tra phân trang và lọc tuyến đường (GET `/api/v1/routes?page=0&size=20`) hoạt động trơn tru.

## 3. Kiểm thử Validation Nghiệp vụ (Business Validation Testing)
- **Regex mã code**: Thử tạo tuyến đường với các mã code chứa chữ thường hoặc ký tự đặc biệt không cho phép (ví dụ: `sg_dl`, `SG DL`) -> Phải bị chặn (HTTP 400).
- **Mã trùng lặp**: Thử tạo/cập nhật với mã code đã tồn tại trên hệ thống -> Phải trả về `DUPLICATE_CODE` (HTTP 400).
- **Trùng lặp trạm**: Thử tạo tuyến đường có trạm đi trùng với trạm đến -> Phải trả về `INVALID_STATION_RELATION` (HTTP 400).
- **Trạm không hoạt động (Inactive Station)**: Thử tạo/cập nhật tuyến đường liên kết với bến xe có `active = false` -> Phải trả về `STATION_INACTIVE` (HTTP 400).

## 4. Kiểm thử Phân quyền (Authorization Testing)
- **ADMIN**: Thử nghiệm gọi toàn bộ các API (GET, POST, PUT, PATCH status) -> Phải hoạt động bình thường (HTTP 200/201).
- **STAFF**: Thử nghiệm gọi API xem dữ liệu (GET) -> Hoạt động bình thường (HTTP 200); Thử gọi POST, PUT, PATCH status -> Phải bị từ chối (HTTP 403 Forbidden).
- **DRIVER / CUSTOMER**: Thử nghiệm gọi bất kỳ API nào -> Phải bị chặn hoàn toàn (HTTP 403 Forbidden).

## 5. Kiểm thử Xóa mềm (Soft Delete Testing)
- Thực hiện PATCH `/api/v1/routes/{id}/status?active=false` -> Trạng thái active phải chuyển sang `false` và `deleted_at` được gán mốc thời gian hiện tại. Khi gọi danh sách có lọc active=true thì tuyến đường này không xuất hiện.
