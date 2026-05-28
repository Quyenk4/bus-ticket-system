# Tập dữ liệu Kiểm thử Thực tế và Dữ liệu Seeder - BT-STAFF-001

## 1. Dữ liệu Người dùng liên kết Hợp lệ (Seeded Users in SafeAuthSeeder)
Các tài khoản người dùng được khởi tạo từ SafeAuthSeeder dùng để liên kết thử nghiệm:

* **Tài khoản vai trò STAFF (Hợp lệ liên kết)**:
  * ID: `staffUser` (Tra cứu từ database)
  * Email: `staff@test.com`
  * Họ tên: `Nhân viên bán vé`
  * SĐT: `0909000002`
* **Tài khoản vai trò DRIVER (Bị từ chối liên kết)**:
  * Email: `driver1@test.com`
  * Họ tên: `Tài xế Nguyễn Văn Hùng`
  * SĐT: `0911000001`
* **Tài khoản vai trò ADMIN (Bị từ chối liên kết)**:
  * Email: `admin@test.com`
  * Họ tên: `Quản trị viên hệ thống`
  * SĐT: `0909000001`

---

## 2. Dữ liệu Hồ sơ Nhân viên mẫu khởi tạo (Seeded Profiles in StaffProfileSeeder)
Các bản ghi hồ sơ mặc định được khởi tạo tự động khi hệ thống rỗng:

1. **Hồ sơ bán vé (STF-SELLER-001)**:
   * Mã nhân viên: `STF-SELLER-001`
   * Họ tên: `Nhân viên bán vé`
   * SĐT: `0909000002`
   * Vị trí: `TICKET_SELLER` (Nhân viên bán vé)
   * Liên kết: Tự động tìm và liên kết thành công với tài khoản `staff@test.com`. Email hồ sơ tự động đồng bộ thành `staff@test.com`.
2. **Hồ sơ điều hành (STF-OPS-001)**:
   * Mã nhân viên: `STF-OPS-001`
   * Họ tên: `Nguyễn Văn Điều Hành`
   * SĐT: `0909000088`
   * Email: `operator1@test.com`
   * Vị trí: `OPERATOR` (Nhân viên điều hành)
   * Liên kết: `null` (Chưa liên kết tài khoản)
3. **Hồ sơ soát vé (STF-CHECKIN-001)**:
   * Mã nhân viên: `STF-CHECKIN-001`
   * Họ tên: `Trần Văn Soát Vé`
   * SĐT: `0909000099`
   * Email: `checkin1@test.com`
   * Vị trí: `CHECKIN_STAFF` (Nhân viên soát vé)
   * Liên kết: `null` (Chưa liên kết tài khoản)
