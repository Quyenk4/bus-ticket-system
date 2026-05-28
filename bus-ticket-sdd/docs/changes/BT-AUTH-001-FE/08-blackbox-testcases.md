# 🧪 Blackbox Test Cases: BT-AUTH-001-FE

Danh sách các kịch bản kiểm thử hộp đen cho module xác thực Frontend.

---

## 1. Đăng ký (Registration)

| ID | Tên kịch bản | Đầu vào (Input) | Kết quả mong đợi (Expected Output) |
|:---|:---|:---|:---|
| TC-REG-01 | Đăng ký thành công | Email hợp lệ, mật khẩu > 6 ký tự | Thông báo thành công, điều hướng sang trang Login |
| TC-REG-02 | Trùng Email | Email đã tồn tại trong hệ thống | Hiển thị lỗi "Email đã được sử dụng" |
| TC-REG-03 | Sai định dạng Email | Nhập "abc", "abc@" | Hiển thị lỗi validation "Email không đúng định dạng" |
| TC-REG-04 | Mật khẩu quá ngắn | Mật khẩu < 6 ký tự | Hiển thị lỗi validation "Mật khẩu tối thiểu 6 ký tự" |

---

## 2. Đăng nhập (Login)

| ID | Tên kịch bản | Đầu vào (Input) | Kết quả mong đợi (Expected Output) |
|:---|:---|:---|:---|
| TC-LOG-01 | Login CUSTOMER thành công | Email/Password khách hàng đúng | Lưu Token, điều hướng về `/customer` |
| TC-LOG-02 | Login STAFF/ADMIN thành công | Email/Password nhân viên đúng | Lưu Token, điều hướng về `/internal` |
| TC-LOG-03 | Sai mật khẩu | Password sai | Hiển thị lỗi "Email hoặc mật khẩu không chính xác" |
| TC-LOG-04 | Email không tồn tại | Email chưa đăng ký | Hiển thị lỗi "Email hoặc mật khẩu không chính xác" |

---

## 3. Bảo vệ Route (Protected Routes)

| ID | Tên kịch bản | Trạng thái | Truy cập | Kết quả mong đợi (Expected Output) |
|:---|:---|:---|:---|:---|
| TC-PRO-01 | Truy cập Dashboard không login | Chưa login | `/customer` hoặc `/internal` | Tự động điều hướng về `/login` |
| TC-PRO-02 | Khách hàng vào trang nội bộ | Đã login CUSTOMER | `/internal` | Tự động điều hướng về `/customer` (hoặc hiển thị 403) |
| TC-PRO-03 | Nhân viên vào trang khách hàng | Đã login STAFF/ADMIN | `/customer` | Tự động điều hướng về `/internal` |

---

## 4. Đăng xuất (Logout)

| ID | Tên kịch bản | Hành động | Kết quả mong đợi (Expected Output) |
|:---|:---|:---|:---|
| TC-OUT-01 | Đăng xuất chủ động | Click nút Logout | Xóa Token, điều hướng về `/login` |
| TC-OUT-02 | Token hết hạn (401) | Thao tác bất kỳ với token cũ | Tự động logout, điều hướng về `/login` |
