# Test Results (Kết quả chạy kiểm thử)

## 1. Tóm tắt kết quả kiểm thử đơn vị

Toàn bộ suite kiểm thử tự động của dự án đã hoàn thành chạy với kết quả vượt qua tuyệt đối 100%:

```
[INFO] Results:
[INFO] 
[INFO] Tests run: 63, Failures: 0, Errors: 0, Skipped: 0
[INFO] 
[INFO] ------------------------------------------------------------------------
[INFO] BUILD SUCCESS
[INFO] ------------------------------------------------------------------------
```

---

## 2. Chi tiết thực thi các ca kiểm thử `MyProfileServiceTest`

Lớp kiểm thử `MyProfileServiceTest` đã được chạy độc lập và trả về kết quả thành công hoàn hảo trên toàn bộ 12 test cases:

| Mã ca kiểm thử | Nội dung kiểm thử | Kết quả | Ghi chú |
|---|---|---|---|
| **TC-01** | `getMyProfile_AdminProfile_Success` | **PASSED** | Lấy thông tin admin thành công, hồ sơ nghiệp vụ bằng null. |
| **TC-02** | `getMyProfile_StaffWithProfile_Success` | **PASSED** | Trả về chính xác thông tin nhân sự và mã nhân viên liên kết. |
| **TC-03** | `getMyProfile_StaffWithoutProfile_GracefulNull` | **PASSED** | Lọc và trả về null-safe trơn tru nếu nhân viên chưa được liên kết. |
| **TC-04** | `getMyProfile_DriverWithProfile_Success` | **PASSED** | Trả về chính xác thông tin tài xế và số GPLX liên kết. |
| **TC-05** | `getMyProfile_DriverWithoutProfile_GracefulNull` | **PASSED** | Lọc và trả về null-safe trơn tru nếu tài xế chưa được liên kết. |
| **TC-06** | `getMyProfile_CustomerProfile_Success` | **PASSED** | Lấy thông tin khách hàng thành công. |
| **TC-07** | `updateMyProfile_MutableFields_SuccessAndSync` | **PASSED** | Cập nhật thành công họ tên và số điện thoại, đồng bộ sang hồ sơ. |
| **TC-08** | `updateMyProfile_EscalationAttemptIgnored_EmailRoleActiveImmutable` | **PASSED** | Bỏ qua và chặn thành công hành vi cố tình leo thang ghi đè email/role/active. |
| **TC-09** | `changePassword_WrongCurrentPassword_ThrowsException` | **PASSED** | Ném lỗi `CURRENT_PASSWORD_INVALID` khi mật khẩu hiện tại sai. |
| **TC-10** | `changePassword_PasswordReuse_ThrowsException` | **PASSED** | Ném lỗi `NEW_PASSWORD_SAME_AS_OLD` khi trùng mật khẩu cũ. |
| **TC-11** | `changePassword_ConfirmMismatch_ThrowsException` | **PASSED** | Ném lỗi `NEW_PASSWORD_CONFIRM_MISMATCH` khi không khớp mật khẩu mới. |
| **TC-12** | `changePassword_Success` | **PASSED** | Thay đổi mật khẩu thành công và băm mật khẩu bảo mật bằng BCrypt. |
