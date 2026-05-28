# ✅ Review Checklist: BT-AUTH-001-FE

Danh sách kiểm tra để đảm bảo chất lượng triển khai module Authentication.

---

## 1. Bảo mật & Lưu trữ

- [ ] JWT có được lưu vào `localStorage` sau khi đăng nhập thành công không?
- [ ] Token có được xóa sạch khi người dùng nhấn "Đăng xuất" không?
- [ ] Header `Authorization` có được tự động đính kèm vào các request gọi API không?
- [ ] Lỗi 401 có gây ra việc tự động logout và chuyển hướng về trang đăng nhập không?

## 2. Điều hướng & Phân quyền

- [ ] Người chưa đăng nhập có bị chặn khi truy cập `/customer` hoặc `/internal` không?
- [ ] Role `CUSTOMER` có được chuyển hướng đúng về `/customer` không?
- [ ] Role `ADMIN`, `STAFF`, `DRIVER` có được chuyển hướng đúng về `/internal` không?
- [ ] Người đã đăng nhập có bị chặn (redirect ngược ra) khi cố tình vào trang `/login` hoặc `/register` không?

## 3. Giao diện & Trải nghiệm (UI/UX)

- [ ] Các thông báo lỗi (Sai mật khẩu, Email không tồn tại...) có hiển thị bằng **Tiếng Việt** không?
- [ ] Màu sắc và Typography có tuân thủ đúng `DESIGN_GUIDE.md` không?
- [ ] Các nút bấm, ô nhập liệu có khớp với prototype đã xuất từ Stitch không?
- [ ] Trạng thái Loading có hiển thị khi hệ thống đang fetch dữ liệu user không?

## 4. Mã nguồn (Code Quality)

- [ ] Có sử dụng các biến môi trường cho API Base URL không (không hardcode)?
- [ ] Mã Role có sử dụng đúng mã: `CUSTOMER`, `ADMIN`, `STAFF`, `DRIVER` không?
- [ ] Các component auth có được tổ chức gọn gàng trong thư mục `src/auth` hoặc tương đương không?
