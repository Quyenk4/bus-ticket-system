# Dữ liệu Kiểm thử

## Mẫu Bến xe (Station)

```json
[
  {
    "code": "BXMD",
    "name": "Bến xe Miền Đông Mới",
    "address": "501 Hoàng Hữu Nam, P. Long Bình, TP. Thủ Đức",
    "province": "Hồ Chí Minh",
    "latitude": 10.8809,
    "longitude": 106.8124
  },
  {
    "code": "BXMT",
    "name": "Bến xe Miền Tây",
    "address": "395 Kinh Dương Vương, P. An Lạc, Q. Bình Tân",
    "province": "Hồ Chí Minh",
    "latitude": 10.7291,
    "longitude": 106.6083
  },
  {
    "code": "BXD",
    "name": "Bến xe Đà Lạt",
    "address": "01 Tô Hiến Thành, P. 3",
    "province": "Lâm Đồng",
    "latitude": 11.9333,
    "longitude": 108.4333
  }
]
```

## Mẫu Điểm Đón (Pickup Point) (Cho Bến xe Miền Đông Mới - BXMD)

```json
[
  {
    "name": "Cổng Số 1 (Nội tỉnh)",
    "address": "Mặt tiền đường Hoàng Hữu Nam",
    "latitude": 10.8810,
    "longitude": 106.8125,
    "displayOrder": 1
  },
  {
    "name": "Cổng Số 2 (Liên tỉnh)",
    "address": "Mặt tiền đường Hoàng Hữu Nam",
    "latitude": 10.8808,
    "longitude": 106.8123,
    "displayOrder": 2
  }
]
```

## Mẫu Điểm Trả (Dropoff Point) (Cho Bến xe Miền Đông Mới - BXMD)

```json
[
  {
    "name": "Khu vực trả khách A",
    "address": "Bãi đỗ xe phía Nam",
    "latitude": 10.8805,
    "longitude": 106.8120,
    "displayOrder": 1
  }
]
```

## Người dùng Kiểm thử Admin/Staff
*(Giả định các tài khoản kiểm thử đã tồn tại từ BT-AUTH-001)*

*   **ADMIN**: `admin@quyenchuyen.vn` / `Password123!`
*   **STAFF**: `staff@quyenchuyen.vn` / `Password123!`
*   **CUSTOMER**: `customer@example.com` / `Password123!`
*   **DRIVER**: `driver@quyenchuyen.vn` / `Password123!`
