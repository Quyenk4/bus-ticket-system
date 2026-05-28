# Kế hoạch Triển khai Cực bộ và Cấu trúc JPA - BT-STAFF-001

## 1. Thiết kế Lược đồ Cơ sở Dữ liệu (Schema Design)
Bảng `staff_profiles` được tạo lập thông qua Hibernate tự động mapping trên nền thực thể `StaffProfile.java`:
```sql
CREATE TABLE staff_profiles (
    id UUID PRIMARY KEY,
    user_id UUID UNIQUE,
    staff_code VARCHAR(50) NOT NULL UNIQUE,
    full_name VARCHAR(100) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    email VARCHAR(100),
    position VARCHAR(50) NOT NULL,
    active BOOLEAN NOT NULL DEFAULT TRUE,
    deleted_at TIMESTAMP,
    created_at TIMESTAMP,
    updated_at TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
);
```

---

## 2. Giải pháp Phòng tránh N+1 Query (Performance Resolution)
Khi gọi API tìm kiếm hoặc danh sách nhân viên, nếu sử dụng truy vấn Hibernate mặc định sẽ gây ra vấn đề truy vấn N+1 (truy vấn từng `User` riêng lẻ cho mỗi `StaffProfile` được liệt kê).
Hệ thống giải quyết triệt để vấn đề này bằng cách viết truy vấn tùy chỉnh với từ khóa **`LEFT JOIN FETCH sp.user u`** trong `StaffProfileRepository`:
```java
@Query(value = "SELECT sp FROM StaffProfile sp LEFT JOIN FETCH sp.user u WHERE sp.deletedAt IS NULL ...")
Page<StaffProfile> searchStaffProfiles(...);
```
Điều này đảm bảo Hibernate chỉ thực hiện đúng **1 câu lệnh SQL duy nhất** chứa phép JOIN để nạp đồng thời toàn bộ thông tin tài khoản liên kết của danh sách nhân viên.

---

## 3. Thiết kế Kiểm xác Biểu mẫu (Validation Design)
Sử dụng các annotation tiêu chuẩn của `jakarta.validation.constraints` trong `StaffProfileRequest`:
* `@NotBlank` cho họ tên và số điện thoại.
* `@Pattern(regexp = "^STF-[A-Z0-9-]+$")` để ràng buộc định dạng mã nhân viên bắt đầu bằng STF.
* `@Pattern(regexp = "^(0|\\+84)[0-9]{9,10}$")` để xác thực số điện thoại chuẩn Việt Nam.
* `@Email` để kiểm soát định dạng địa chỉ thư điện tử.

---

## 4. Bảo mật Phân quyền (Security & RBAC Mappings)
Các phân quyền được gate bằng annotation `@PreAuthorize` trực tiếp tại controller thông qua cấu hình Spring Method Security:
* Quy trình đọc dữ liệu: `@PreAuthorize("hasAnyAuthority('ADMIN', 'STAFF')")` cho phép quản trị viên và chính nhân viên có quyền truy xuất thông tin nhân sự.
* Quy trình thay đổi (CRUD & Linkage): `@PreAuthorize("hasAuthority('ADMIN')")` giới hạn quyền chỉnh sửa thông tin, tạo hồ sơ mới, liên kết tài khoản hoặc xóa bỏ chỉ dành riêng cho tài khoản quản trị hệ thống (`ADMIN`).
* Các vai trò như tài xế (`DRIVER`) và khách hàng (`CUSTOMER`) hoàn toàn không được cấp phép truy cập.
