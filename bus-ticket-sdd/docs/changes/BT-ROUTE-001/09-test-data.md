# Dữ liệu Kiểm thử (Test Data)

Tài liệu này chứa dữ liệu mẫu dùng để chạy các kịch bản kiểm thử Blackbox và kiểm thử tự động cho chức năng Quản lý Tuyến đường (BT-ROUTE-001).

---

## 1. Dữ liệu Bến xe mẫu (Stations Data)

Trước khi thực hiện kiểm thử Tuyến đường, hệ thống cần tồn tại các bến xe sau đây trong cơ sở dữ liệu:

### Bến xe đang hoạt động (`active = true`)
```json
[
  {
    "id": "11111111-1111-1111-1111-111111111111",
    "code": "BXMD",
    "name": "Bến xe Miền Đông Mới",
    "province": "Hồ Chí Minh",
    "active": true
  },
  {
    "id": "22222222-2222-2222-2222-222222222222",
    "code": "BXD",
    "name": "Bến xe Đà Lạt",
    "province": "Lâm Đồng",
    "active": true
  },
  {
    "id": "33333333-3333-3333-3333-333333333333",
    "code": "BXNT",
    "name": "Bến xe Phía Nam Nha Trang",
    "province": "Khánh Hòa",
    "active": true
  }
]
```

### Bến xe đã bị tạm ngưng (`active = false`)
```json
[
  {
    "id": "99999999-9999-9999-9999-999999999999",
    "code": "BXPM",
    "name": "Bến xe Phan Rang Cũ",
    "province": "Ninh Thuận",
    "active": false
  }
]
```

---

## 2. Dữ liệu Tuyến đường mẫu thành công (TC-01 Payloads)

### Payload 1: Tuyến Sài Gòn - Đà Lạt
```json
{
  "code": "SG-DL-01",
  "name": "Sài Gòn - Đà Lạt Express",
  "departureStationId": "11111111-1111-1111-1111-111111111111",
  "arrivalStationId": "22222222-2222-2222-2222-222222222222",
  "distanceKm": 310.5,
  "estimatedDurationMinutes": 420
}
```

### Payload 2: Tuyến Sài Gòn - Nha Trang
```json
{
  "code": "SG-NT-02",
  "name": "Sài Gòn - Nha Trang Express",
  "departureStationId": "11111111-1111-1111-1111-111111111111",
  "arrivalStationId": "33333333-3333-3333-3333-333333333333",
  "distanceKm": 435.0,
  "estimatedDurationMinutes": 540
}
```

---

## 3. Dữ liệu Tuyến đường lỗi (TC-02 -> TC-05 Payloads)

### Lỗi trùng mã tuyến (TC-02)
*Gửi hai lần cùng payload dưới đây:*
```json
{
  "code": "SG-DL-01",
  "name": "Sài Gòn - Đà Lạt Express",
  "departureStationId": "11111111-1111-1111-1111-111111111111",
  "arrivalStationId": "22222222-2222-2222-2222-222222222222",
  "distanceKm": 310.0,
  "estimatedDurationMinutes": 420
}
```

### Lỗi mã không đúng Regex (TC-03)
*Mã chứa khoảng trắng:*
```json
{
  "code": "SG DL 01",
  "name": "Sài Gòn - Đà Lạt Express",
  "departureStationId": "11111111-1111-1111-1111-111111111111",
  "arrivalStationId": "22222222-2222-2222-2222-222222222222",
  "distanceKm": 310.0,
  "estimatedDurationMinutes": 420
}
```
*Mã chứa chữ thường:*
```json
{
  "code": "sg-dl-01",
  "name": "Sài Gòn - Đà Lạt Express",
  "departureStationId": "11111111-1111-1111-1111-111111111111",
  "arrivalStationId": "22222222-2222-2222-2222-222222222222",
  "distanceKm": 310.0,
  "estimatedDurationMinutes": 420
}
```

### Lỗi trạm khởi hành trùng trạm kết thúc (TC-04)
```json
{
  "code": "SG-SG-01",
  "name": "Nội thành Sài Gòn",
  "departureStationId": "11111111-1111-1111-1111-111111111111",
  "arrivalStationId": "11111111-1111-1111-1111-111111111111",
  "distanceKm": 10.0,
  "estimatedDurationMinutes": 30
}
```

### Lỗi trạm liên kết bị tạm ngưng (TC-05)
```json
{
  "code": "SG-PR-03",
  "name": "Sài Gòn - Phan Rang Express",
  "departureStationId": "11111111-1111-1111-1111-111111111111",
  "arrivalStationId": "99999999-9999-9999-9999-999999999999",
  "distanceKm": 350.0,
  "estimatedDurationMinutes": 450
}
```

---

## 4. Tài khoản Kiểm thử (User Accounts)

Tài khoản kiểm thử đã được thiết lập sẵn từ seed script của phân hệ bảo mật (`seed-auth.sql`):

| Role | Email | Password |
|---|---|---|
| **ADMIN** | `admin@test.com` | `123456` |
| **STAFF** | `staff@test.com` | `123456` |
| **DRIVER** | `driver@test.com` | `123456` |
| **CUSTOMER** | *Tự đăng ký qua Auth controller* | |
