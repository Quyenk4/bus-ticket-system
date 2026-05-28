# ✅ Review Checklist: BT-CORE-INIT

---

## 1. Hạ tầng & Cấu hình
- [x] Đã có file `.env.example` cho cả BE và FE?
- [x] Đã tắt `open-in-view` trong Backend?
- [x] Biến môi trường Frontend không bao gồm `/api/v1`?

---

## 2. Chuẩn phản hồi API
- [x] `ApiResponse` có trường `status` (success/error)?
- [x] `ApiResponse` có trường `timestamp`?
- [x] Frontend interceptor đã xử lý chuẩn mới?

---

## 3. Tài liệu SDD
- [x] Bộ tài liệu có đầy đủ 13 file (00-12)?
- [x] Các ví dụ response trong tài liệu đã khớp với thực tế?
- [x] Chiến lược Concurrency đã được mô tả rõ ràng?

---

## 4. Kiểm soát Phạm vi
- [x] KHÔNG có logic Authentication?
- [x] KHÔNG có logic Booking/Seat?
- [x] KHÔNG có logic Locking trong code?

---

## 5. Kết quả kiểm thử
- [x] `mvn clean test` trả về Build Success?
- [x] Spring Context load thành công?
