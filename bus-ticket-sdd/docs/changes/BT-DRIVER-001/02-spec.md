# 02 - Đặc Tả Chi Tiết (Specification)

## 1. Entity Design
### Driver Entity
Bảng `drivers` chịu trách nhiệm lưu trữ thông tin về Tài xế.

| Field | Type | Rule / Validation | Ý Nghĩa |
|---|---|---|---|
| `id` | UUID | Primary Key, Tự động sinh | Định danh duy nhất |
| `code` | String | Not Null, Unique, Regex `^[A-Z0-9-]+$`, Max 50 | Mã nhân viên/tài xế (VD: DRV-HCM-001) |
| `fullName` | String | Not Null, Max 255 | Họ và tên đầy đủ |
| `phone` | String | Not Null, Unique, Regex `^(0\|\+84)[0-9]{9,10}$` | Số điện thoại VN hợp lệ |
| `email` | String | Optional (có thể null), Unique nếu có, Max 100 | Email liên lạc |
| `dateOfBirth` | LocalDate | Có thể null | Ngày sinh |
| `gender` | String | Max 20 | Giới tính |
| `address` | String | Max 500 | Địa chỉ thường trú |
| `nationalId` | String | Not Null, Unique, Max 50 | Số CCCD/CMND |
| `licenseNumber` | String | Not Null, Unique, Max 50 | Số Giấy phép lái xe (GPLX) |
| `licenseClass` | Enum | Not Null, (B2, C, D, E, FC) | Hạng GPLX |
| `licenseExpiryDate`| LocalDate | Not Null, Must be in Future | Ngày hết hạn GPLX |
| `yearsOfExperience`| Integer | Not Null, Min 0 | Số năm kinh nghiệm lái xe |
| `active` | Boolean | Not Null (Soft delete style) | Trạng thái đang làm việc (True = Đang làm, False = Nghỉ/Đình chỉ) |
| `available` | Boolean | Not Null | Tình trạng sẵn sàng chạy chuyến (True = Rảnh, False = Bận) |
| `deletedAt` | LocalDateTime| Nullable | Dấu thời gian khi `active=false` |
| `createdAt` | LocalDateTime| Updatable = false | Thời gian tạo |
| `updatedAt` | LocalDateTime| Tự động cập nhật | Thời gian cập nhật gần nhất |

### LicenseClass Enum
Các giá trị: `B2`, `C`, `D`, `E`, `FC`.

## 2. API Specifications

Toàn bộ payload trả về chuẩn `ApiResponse<T>`. Phân trang mặc định ở BE bắt đầu từ `page = 0`.

### 2.1. GET /api/v1/drivers
- **Mô tả**: Lấy danh sách tài xế.
- **Quyền**: `ADMIN`, `STAFF`.
- **Query Params**:
  - `page` (int): Trang số mấy (0-indexed).
  - `size` (int): Kích thước trang.
  - `keyword` (String): Tìm theo `code`, `fullName`, `phone`, `licenseNumber`.
  - `active` (Boolean): Bộ lọc trạng thái làm việc.
  - `available` (Boolean): Bộ lọc trạng thái sẵn sàng.
  - `licenseClass` (Enum): Bộ lọc hạng bằng lái.
- **Response**: `ApiResponse<Page<DriverResponse>>`

### 2.2. GET /api/v1/drivers/{id}
- **Mô tả**: Lấy thông tin chi tiết một tài xế bằng UUID.
- **Quyền**: `ADMIN`, `STAFF`.
- **Response**: `ApiResponse<DriverResponse>`

### 2.3. POST /api/v1/drivers
- **Mô tả**: Tạo tài xế mới.
- **Quyền**: `ADMIN`.
- **Body**: `DriverRequest`
- **Response**: `ApiResponse<DriverResponse>`

### 2.4. PUT /api/v1/drivers/{id}
- **Mô tả**: Cập nhật thông tin tài xế.
- **Quyền**: `ADMIN`.
- **Body**: `DriverRequest`
- **Response**: `ApiResponse<DriverResponse>`

### 2.5. PATCH /api/v1/drivers/{id}/status?active={boolean}
- **Mô tả**: Đổi trạng thái kích hoạt (Active/Inactive - Soft Delete). Nếu `active=false`, ghi nhận `deletedAt=now`. Nếu `active=true`, reset `deletedAt=null`.
- **Quyền**: `ADMIN`.

### 2.6. PATCH /api/v1/drivers/{id}/availability?available={boolean}
- **Mô tả**: Đổi trạng thái khả dụng để sẵn sàng nhận chuyến (Available/Unavailable).
- **Quyền**: `ADMIN`.

## 3. Validations & Error Handling
- **Duplicate Checks**: Kiểm tra trên Database chặn trùng lặp `code`, `phone`, `email` (nếu có), `nationalId`, `licenseNumber`. Nếu trùng, báo lỗi tương ứng (`DRIVER_PHONE_ALREADY_EXISTS`, v.v.). Khi check Unique, bỏ qua các record đã bị Soft Delete (`deletedAt IS NOT NULL`).
- **Date Check**: `licenseExpiryDate` phải ở tương lai. Validate ở cả cấp độ Annotation `@Future` lẫn Logic ở Service để ném ra mã `INVALID_LICENSE_EXPIRY_DATE`.

## 4. DTO Flattening (DriverResponse)
Dữ liệu trả về Frontend sẽ được làm phẳng hoàn toàn, bao gồm các label tự dịch để Frontend không phải xử lý phức tạp:
- `licenseClassLabel`: Chuyển "E" thành "Hạng E".
- `activeLabel`: True = "Đang làm việc", False = "Đã nghỉ việc".
- `availableLabel`: True = "Sẵn sàng", False = "Đang bận".

## 5. Seeder Behavior
Hệ thống đi kèm class `DriverSeeder` implement `CommandLineRunner`, chỉ kích hoạt khi cấu hình `app.seed.enabled=true`. Nó sẽ chèn sẵn 10 bản ghi Driver Việt Nam thực tế vào Database nếu bảng đang rỗng. Ngăn chặn việc chạy trên Production.
