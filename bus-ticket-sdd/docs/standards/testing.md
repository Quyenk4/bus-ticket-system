# 🧪 Tiêu chuẩn Kiểm thử (Testing Standards)

Tài liệu này quy định quy trình và yêu cầu kiểm thử cho hệ thống.

---

## 1. Các cấp độ kiểm thử

- **Unit Test**: Kiểm thử logic tại Service layer và Utility classes. Độ bao phủ (Coverage) mục tiêu: > 80%.
- **Integration Test**: Kiểm thử tương tác giữa các tầng (Controller → Service → Repository) và Database.
- **API Test**: Kiểm thử end-to-end các endpoint sử dụng Postman hoặc RestAssured.

---

## 2. Quy tắc đặt tên (Naming Convention)

- `[MethodName]_[Scenario]_[ExpectedResult]`
- Ví dụ: `createBooking_WithValidData_ReturnsSuccess()`

---

## 3. Concurrency Testing 🚩

Do tính chất của hệ thống đặt vé, các test case xử lý đồng thời là bắt buộc:

- Mô phỏng 2 người dùng cùng chọn 1 ghế tại cùng 1 thời điểm.
- Kiểm tra tính đúng đắn của cơ chế Locking (Optimistic/Pessimistic).

---

## 4. Các hành vi bị CẤM (FORBIDDEN Practices)

- ❌ Chỉ kiểm thử luồng thành công (Happy-path only).
- ❌ Bỏ qua các bài kiểm tra xử lý đồng thời (Concurrency tests).
- ❌ Kiểm thử đặt vé mà không kiểm tra khả năng Rollback khi có lỗi.
- ❌ Thiếu Integration Test cho các nghiệp vụ quan trọng (Booking, Payment).
- ❌ Phụ thuộc hoàn toàn vào kiểm thử thủ công.

---

## 5. Chiến lược Rollback

- Mọi bài test liên quan đến dữ liệu phải được thực hiện trong `@Transactional` và tự động rollback sau khi hoàn thành.
- Đảm bảo môi trường test luôn sạch sẽ.

---

## 6. Phạm vi kiểm thử tối thiểu

Mỗi ticket SDD phải có test case cho:
- Logic nghiệp vụ chính.
- Validation dữ liệu (Input sai/thiếu).
- Phân quyền (Access Control).
- Xử lý lỗi (Exception handling).
