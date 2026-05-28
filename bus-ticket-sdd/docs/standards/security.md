# 🔒 Tiêu chuẩn Bảo mật (Security Standards)

Tài liệu này quy định các biện pháp bảo mật cho hệ thống.

---

## 1. Password Policy

- Mật khẩu phải có ít nhất 8 ký tự.
- Bao gồm chữ hoa, chữ thường, số và ký tự đặc biệt.
- **Mã hóa**: Sử dụng `BCryptPasswordEncoder` để băm (hash) mật khẩu trước khi lưu.

---

## 2. JWT Rules (JSON Web Token)

- Sử dụng thuật toán `HS256` hoặc `RS256`.
- **Payload**: Chỉ chứa các thông tin cần thiết (`sub`, `roles`, `exp`). Không chứa dữ liệu nhạy cảm.
- **Expiration**: Token ngắn hạn (VD: 2 giờ) + Refresh Token dài hạn.

---

## 3. Secret Management

- **Tuyệt đối không hardcode secret keys** trong code.
- Sử dụng biến môi trường (`ENV`) hoặc cấu hình bảo mật (Spring Cloud Config, Azure Key Vault).

---

## 4. API Protection

- **CORS**: Chỉ cho phép các domain được tin tưởng.
- **Rate Limiting**: Giới hạn số lượng request từ một IP để tránh DDoS.
- **Input Sanitization**: Ngăn chặn SQL Injection và XSS.

---

## 5. Validation

- Kiểm tra quyền truy cập (Role-based Access Control - RBAC) tại cả tầng Controller và Service.
- Validate mọi dữ liệu từ Client gửi lên.

---

## 6. Audit Logging

- Ghi lại các hành động nhạy cảm:
  - Thay đổi thông tin user.
  - Thay đổi giá vé.
  - Hủy booking.
- Log bao gồm: `user_id`, `action`, `timestamp`, `ip_address`.
