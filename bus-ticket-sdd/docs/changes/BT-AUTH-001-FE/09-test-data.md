# 📊 Test Data: BT-AUTH-001-FE

Dữ liệu mẫu phục vụ cho việc kiểm thử module xác thực.

---

## 1. Tài khoản Khách hàng (CUSTOMER)

- **Email**: `customer@example.com`
- **Password**: `password123`
- **Role**: `CUSTOMER`
- **Mục đích**: Kiểm tra luồng đăng nhập khách hàng và điều hướng về `/customer`.

---

## 2. Tài khoản Quản trị viên (ADMIN)

- **Email**: `admin@example.com`
- **Password**: `admin123`
- **Role**: `ADMIN`
- **Mục đích**: Kiểm tra luồng đăng nhập nội bộ và điều hướng về `/internal`.

---

## 3. Tài khoản Nhân viên (STAFF)

- **Email**: `staff@example.com`
- **Password**: `staff123`
- **Role**: `STAFF`
- **Mục đích**: Kiểm tra luồng nhân viên bán vé.

---

## 4. Tài khoản Tài xế (DRIVER)

- **Email**: `driver@example.com`
- **Password**: `driver123`
- **Role**: `DRIVER`
- **Mục đích**: Kiểm tra luồng tài xế check-in.

---

## 5. Dữ liệu lỗi (Negative Test Data)

- **Invalid Email**: `not-an-email`, `user@`, `@domain.com`
- **Short Password**: `12345`
- **Expired Token**: (Sử dụng token giả lập hoặc chờ token backend hết hạn)
