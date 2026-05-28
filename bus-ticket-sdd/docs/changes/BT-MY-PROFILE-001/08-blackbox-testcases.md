# Blackbox Test Cases (Kịch bản kiểm thử hộp đen)

## 1. Nhóm kịch bản lấy thông tin hồ sơ (GET /api/v1/me/profile)

### TC-01: Lấy hồ sơ tài khoản vai trò ADMIN thành công
1. **Các bước**:
   - Đăng nhập tài khoản ADMIN (`admin@test.com`).
   - Gửi yêu cầu `GET /api/v1/me/profile`.
2. **Kết quả kỳ vọng**: Trả về HTTP 200, `profileType = "ADMIN"`, các đối tượng tóm tắt `staffProfile` và `driverProfile` đều bằng `null`.

### TC-02: Lấy hồ sơ tài khoản vai trò STAFF (Có liên kết hồ sơ) thành công
1. **Các bước**:
   - Đăng nhập tài khoản STAFF (`staff@test.com`).
   - Gửi yêu cầu `GET /api/v1/me/profile`.
2. **Kết quả kỳ vọng**: Trả về HTTP 200, `profileType = "STAFF"`, đối tượng `staffProfile` chứa đầy đủ thông tin mã nhân sự, họ tên, số điện thoại, email nghiệp vụ, và vị trí công việc tiếng Việt.

### TC-03: Lấy hồ sơ tài khoản vai trò STAFF (Chưa được liên kết hồ sơ) - Null Safety
1. **Các bước**:
   - Đăng nhập tài khoản STAFF chưa được liên kết hồ sơ nghiệp vụ.
   - Gửi yêu cầu `GET /api/v1/me/profile`.
2. **Kết quả kỳ vọng**: Trả về HTTP 200, `profileType = "STAFF"`, đối tượng `staffProfile` bằng `null` một cách an toàn, không có bất kỳ ngoại lệ hệ thống nào xảy ra.

---

## 2. Nhóm kịch bản cập nhật hồ sơ (PUT /api/v1/me/profile)

### TC-04: Cập nhật thông tin cá nhân cơ bản và kiểm tra đồng bộ
1. **Các bước**:
   - Đăng nhập tài khoản STAFF đã liên kết hồ sơ nghiệp vụ.
   - Gửi yêu cầu `PUT /api/v1/me/profile` với payload:
     `{"fullName": "Tên Nhân Viên Mới", "phone": "0987654321"}`.
2. **Kết quả kỳ vọng**: Trả về thông tin cập nhật thành công. Kiểm tra cơ sở dữ liệu xác nhận cả thực thể `User` và `StaffProfile` liên kết đều đã được đổi tên và SĐT, đồng thời thời gian cập nhật (`updatedAt`) đã được thay đổi.

### TC-05: Thử nghiệm thay đổi email/active/role (Chặn leo thang đặc quyền)
1. **Các bước**:
   - Đăng nhập tài khoản bất kỳ.
   - Gửi yêu cầu `PUT /api/v1/me/profile` cố tình chèn các tham số:
     `{"fullName": "Hacker", "email": "hacker@gmail.com", "active": false, "roles": ["ADMIN"]}`.
2. **Kết quả kỳ vọng**: Hệ thống lưu họ tên mới, tuy nhiên các tham số `email`, `active`, và `roles` hoàn toàn bị bỏ qua, danh tính đăng nhập đăng ký được giữ an toàn tuyệt đối.

---

## 3. Nhóm kịch bản đổi mật khẩu (PATCH /api/v1/me/change-password)

### TC-06: Thay đổi mật khẩu thành công
1. **Các bước**:
   - Đăng nhập tài khoản với mật khẩu hiện tại `old_password`.
   - Gửi yêu cầu `PATCH /api/v1/me/change-password` với payload:
     `{"currentPassword": "old_password", "newPassword": "new_password_123", "confirmPassword": "new_password_123"}`.
2. **Kết quả kỳ vọng**: Trả về HTTP 200 thông báo đổi mật khẩu thành công. Sử dụng mật khẩu cũ đăng nhập thử (thất bại), dùng mật khẩu mới đăng nhập thử (thành công).

### TC-07: Từ chối sử dụng lại mật khẩu hiện tại
1. **Các bước**:
   - Đăng nhập tài khoản.
   - Gửi yêu cầu đổi mật khẩu có mật khẩu mới trùng mật khẩu hiện tại.
2. **Kết quả kỳ vọng**: Giao dịch bị từ chối, trả về mã lỗi `NEW_PASSWORD_SAME_AS_OLD` (400 Bad Request).
