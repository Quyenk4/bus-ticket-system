# 🎯 Chiến lược Kiểm thử (Test Strategy)

Tài liệu này định nghĩa cách tiếp cận kiểm thử cho dự án GÔN Express.

---

## 1. Các lớp kiểm thử (Testing Layers)

- **Unit Testing**: Tập trung vào Business logic tại Service layer.
- **Integration Testing**: Kiểm thử tích hợp giữa API, Service và Database.
- **E2E Testing**: Kiểm thử toàn bộ luồng từ UI Frontend đến Backend DB.

---

## 2. API Testing Strategy

- Sử dụng Postman để viết các bài test tự động cho endpoint.
- Kiểm tra các trường hợp:
  - Header (JWT).
  - Status code trả về.
  - Cấu trúc JSON response.
  - Dữ liệu rác/thiếu.

---

## 3. Concurrency & Race-condition Testing 🚩

Đây là phần quan trọng nhất cho hệ thống đặt vé:
- **Scenario**: 50 request đồng thời giữ cùng 1 ghế.
- **Yêu cầu**: Chỉ duy nhất 1 request thành công, 49 request còn lại trả về lỗi `409 Conflict`.
- **Validation**: Kiểm tra database để đảm bảo tính nhất quán.

---

## 4. Kiểm thử Rollback & Transaction

- Giả lập lỗi ở bước cuối cùng của quá trình đặt vé (VD: Lỗi khi lưu Booking).
- **Validation**: Kiểm tra xem ghế đã được release (chuyển về `AVAILABLE`) hay chưa.

---

## 5. Smoke Test & Regression Policy

- **Smoke Test**: Chạy nhanh các luồng quan trọng nhất (Login, Search, Hold) sau mỗi lần deploy.
- **Regression**: Mọi thay đổi code mới không được làm hỏng các tính năng cũ. Sử dụng automation test suite cho việc này.
