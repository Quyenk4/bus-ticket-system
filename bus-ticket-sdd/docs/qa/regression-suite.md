# 🔄 Danh mục Kiểm thử Hồi quy (Regression Suite)

Tài liệu này liệt kê các luồng nghiệp vụ quan trọng cần kiểm tra lại sau mỗi thay đổi.

---

## 1. Luồng Nghiệp vụ Trọng yếu (Critical Flows)

| Tính năng | Độ quan trọng | Kỳ vọng | Concurrency Sensitivity |
|-----------|---------------|---------|-------------------------|
| Tìm kiếm chuyến xe | ⭐⭐⭐⭐⭐ | Hiển thị đúng danh sách | Thấp |
| Giữ ghế (Online) | ⭐⭐⭐⭐⭐ | Ghế chuyển sang HELD, có countdown | **Rất Cao** |
| Đặt vé & Thanh toán | ⭐⭐⭐⭐⭐ | Tạo booking, trừ tiền, ghế chuyển BOOKED | **Cao** |
| Hủy đặt vé | ⭐⭐⭐⭐ | Ghế trở lại AVAILABLE, hoàn tiền (nếu có) | Trung bình |
| Đặt vé tại quầy | ⭐⭐⭐⭐⭐ | Nhân viên đặt thành công, in vé | **Rất Cao** |
| Quét QR lên xe | ⭐⭐⭐⭐ | Tài xế xác nhận khách đã lên xe | Thấp |

---

## 2. Kịch bản Smoke Test

1. Login thành công.
2. Tìm chuyến xe ngày mai.
3. Chọn ghế A01 và xác nhận giữ ghế.
4. Thanh toán thành công.
5. Kiểm tra trạng thái vé trong lịch sử.

---

## 3. Kiểm tra tính nhất quán (Consistency Checklist)

- [ ] Ghế không bao giờ bị Double Booking.
- [ ] Số tiền thanh toán luôn khớp với giá vé.
- [ ] Thông tin khách hàng trên vé khớp với lúc đặt.
- [ ] Trạng thái ghế tự động release sau 10 phút nếu không thanh toán.

---

## 4. Rollback Expectations

Nếu bất kỳ bước nào trong luồng đặt vé bị lỗi, toàn bộ dữ liệu liên quan phải được đưa về trạng thái trước đó (Atomic Transaction).
- **Seat**: Phải trở lại `AVAILABLE`.
- **Booking**: Không được tạo bản ghi rác.
