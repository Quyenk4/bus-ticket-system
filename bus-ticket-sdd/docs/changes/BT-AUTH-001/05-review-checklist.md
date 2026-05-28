# ✅ Review Checklist: BT-AUTH-001

---

## 1. Security Review
- [ ] Mật khẩu đã được hash bằng BCrypt chưa?
- [ ] JWT Secret Key đã được tách ra file cấu hình/env chưa?
- [ ] Token có chứa thông tin nhạy cảm không?
- [ ] Mật khẩu có bị in ra log không?

---

## 2. API Review
- [ ] Response format có tuân thủ `api-response-standard.md`?
- [ ] Các endpoint `/api/v1/auth/**` có được permitAll không?
- [ ] Lỗi đăng nhập có trả về message thân thiện (không báo rõ là sai user hay sai pass)?

---

## 3. Frontend Review
- [ ] Token có được lưu trữ an toàn không?
- [ ] Các route bảo mật có hoạt động đúng không?
- [ ] State đăng nhập có được đồng bộ khi refresh trang không?

---

## 4. Coding Standards
- [ ] Tuân thủ `coding.md`?
- [ ] Có Unit Test cho logic xác thực?
- [ ] Validation dữ liệu đầu vào có đầy đủ không?
