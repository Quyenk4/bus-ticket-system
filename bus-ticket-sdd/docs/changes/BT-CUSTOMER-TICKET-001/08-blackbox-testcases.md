# 08-blackbox-testcases.md

## Kịch bản kiểm thử hộp đen (Blackbox Testcases)
1. **TC-01**: Lấy danh sách vé thành công khi đã có lịch sử đặt vé.
2. **TC-02**: Hiển thị trạng thái rỗng "Bạn chưa có vé nào" nếu khách hàng chưa mua vé bao giờ.
3. **TC-03**: Lọc danh sách vé theo các tab (Tất cả, Sắp đi, Đã sử dụng, Đã hủy) chạy đúng theo logic thời gian khởi hành thực tế và trạng thái của vé.
4. **TC-04**: Xem thông tin chi tiết vé hợp lệ hiển thị e-ticket đẹp mắt kèm mã QR của vé đó.
5. **TC-05**: Xem thông tin chi tiết vé của người dùng khác qua URL -> Hệ thống trả về trang lỗi 403 an toàn.
