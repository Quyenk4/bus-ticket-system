# Tài liệu 07 - Test Strategy & Plan

## 1. Phương pháp Kiểm thử (Testing Methodology)
Để bảo chứng tính đúng đắn và an toàn của tính năng điều hành tài xế, quy trình kiểm thử kết hợp hai chiến lược:

1. **Kiểm thử biên dịch tự động (Automated Verification):**
   - Đảm bảo tất cả các lớp DTO, Repository, Service và Controller mới được thêm vào không làm ảnh hưởng đến cấu trúc tổng thể và các mã nguồn kiểm thử tự động có sẵn của hệ thống.
   - Lệnh thực thi: `mvn clean compile && mvn test`

2. **Kiểm thử hộp đen thông qua API (Manual API Black-box Testing):**
   - Giả lập yêu cầu HTTP thông qua công cụ Postman.
   - Kiểm tra các trường hợp biên, các trường hợp chuyển đổi trạng thái không hợp lệ và kiểm tra phân quyền bảo mật JWT ứng với từng vai trò người dùng (`ADMIN`, `STAFF`, `DRIVER`, `CUSTOMER`).

---

## 2. Tiêu chí Đạt chất lượng (Quality Gates)
- **Compilation Gate:** Biên dịch Java thành công 100%, không phát sinh lỗi hoặc cảnh báo nghiêm trọng.
- **Security Gate:** Tuyệt đối không cho phép tài xế này đọc thông tin hoặc thay đổi trạng thái chuyến xe của tài xế khác. Trả về `403 Forbidden` ngay lập tức.
- **Transition Gate:** Trả về lỗi `400 Bad Request` nếu gửi yêu cầu cập nhật trạng thái không đúng thứ tự (Ví dụ: `SCHEDULED` nhảy trực tiếp sang `RUNNING`).
- **Data Manifest Gate:** Không hiển thị bất kỳ thông tin hành khách nào của các booking chưa được trả tiền (`PENDING_PAYMENT`).
- **COMPLETED Warning Gate:** Hoàn thành chuyến xe thành công ngay cả khi có hành khách chưa check-in nhưng phải đi kèm cảnh báo số lượng người chưa check-in để hiển thị lên FE.
