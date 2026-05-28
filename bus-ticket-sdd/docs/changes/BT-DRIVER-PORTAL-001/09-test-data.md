# Tài liệu 09 - Mock & Seed Test Data

Để tạo dựng dữ liệu giả lập phục vụ quá trình chạy thử và kiểm nghiệm, sử dụng các câu lệnh SQL chèn dữ liệu mẫu dưới đây vào Cơ sở dữ liệu:

## 1. Thiết lập Hồ sơ Tài xế mẫu khớp với User Đăng nhập
```sql
-- 1. Chèn tài khoản User cho tài xế
INSERT INTO users (id, email, password, full_name, role, active, created_at)
VALUES 
('u1111111-e89b-12d3-a456-426614174000', 'driver1@gmail.com', '$2a$10$xyz', 'Tài xế Nguyễn Văn Một', 'DRIVER', 1, GETDATE()),
('u2222222-e89b-12d3-a456-426614174000', 'driver2@gmail.com', '$2a$10$xyz', 'Tài xế Trần Văn Hai', 'DRIVER', 1, GETDATE());

-- 2. Chèn hồ sơ Driver có email trùng khớp
INSERT INTO drivers (id, code, full_name, email, phone, license_number, license_class, active, available, created_at)
VALUES 
('d1111111-e89b-12d3-a456-426614174000', 'DRV001', 'Nguyễn Văn Một', 'driver1@gmail.com', '0912345678', 'GPLX11111', 'CLASS_D', 1, 1, GETDATE()),
('d2222222-e89b-12d3-a456-426614174000', 'DRV002', 'Trần Văn Hai', 'driver2@gmail.com', '0912345679', 'GPLX22222', 'CLASS_E', 1, 1, GETDATE());
```

---

## 2. Tạo chuyến xe gán cho tài xế mẫu trong ngày và tương lai
```sql
-- Chèn chuyến xe hôm nay gán cho Driver 1
INSERT INTO trips (id, code, route_id, bus_id, driver_id, departure_time, estimated_arrival_time, ticket_price, status, active, created_at)
VALUES 
('t1111111-e89b-12d3-a456-426614174000', 'TRIP-TODAY-01', 'r1-uuid', 'b1-uuid', 'd1111111-e89b-12d3-a456-426614174000', 
 DATEADD(hour, 2, GETDATE()), DATEADD(hour, 5, GETDATE()), 200000.00, 'SCHEDULED', 1, GETDATE());

-- Chèn chuyến xe sắp tới gán cho Driver 1
INSERT INTO trips (id, code, route_id, bus_id, driver_id, departure_time, estimated_arrival_time, ticket_price, status, active, created_at)
VALUES 
('t2222222-e89b-12d3-a456-426614174000', 'TRIP-UPCOMING-01', 'r1-uuid', 'b1-uuid', 'd1111111-e89b-12d3-a456-426614174000', 
 DATEADD(day, 2, GETDATE()), DATEADD(day, 2, DATEADD(hour, 3, GETDATE())), 200000.00, 'SCHEDULED', 1, GETDATE());

-- Chèn chuyến xe hôm nay gán cho Driver 2 (để kiểm tra lỗi IDOR)
INSERT INTO trips (id, code, route_id, bus_id, driver_id, departure_time, estimated_arrival_time, ticket_price, status, active, created_at)
VALUES 
('t3333333-e89b-12d3-a456-426614174000', 'TRIP-TODAY-02', 'r1-uuid', 'b1-uuid', 'd2222222-e89b-12d3-a456-426614174000', 
 DATEADD(hour, 4, GETDATE()), DATEADD(hour, 7, GETDATE()), 200000.00, 'SCHEDULED', 1, GETDATE());
```
*(Ghi chú: Thay thế `r1-uuid` và `b1-uuid` bằng ID khóa ngoại thực tế của Route và Bus trong database)*
