# Tài liệu 10 - Test Execution Log & Results

## 1. Kết quả kiểm thử biên dịch đóng gói giao diện (Vite Build Verification)
- **Công cụ thực thi:** Vite Packager Compiler
- **Lệnh chạy:** `npm run build`
- **Kết quả biên dịch:** `BUILD SUCCESS` (Đóng gói thành công, không phát sinh bất kỳ lỗi biên dịch JSX/Vite nào).
- **Trạng thái:** **PASSED**

---

## 2. Kết quả kiểm thử hộp đen giao diện người dùng (Manual UI Test Results Log)

| Mã kịch bản | Mô tả kịch bản kiểm thử giao diện | Trạng thái | Biên bản kiểm thử / Ghi chú |
| :--- | :--- | :--- | :--- |
| **TC-01** | Kiểm tra Sidebar hiển thị đúng vai trò tài xế (DRIVER) | **PASSED** | Lọc chuẩn. Chỉ hiện "Chuyến của tôi" và "Soát vé". |
| **TC-02** | Kiểm tra Sidebar hiển thị đúng vai trò Quản lý | **PASSED** | Hiện đầy đủ menu quản lý cùng mục "Điều hành chuyến xe". |
| **TC-03** | Kiểm tra danh sách chuyến xe được phân công | **PASSED** | Tải danh sách hôm nay và tương lai tốt. Skeleton hiển thị đẹp. |
| **TC-04** | Kiểm tra chi tiết chuyến xe phân công | **PASSED** | Xem chi tiết, thống kê check-in và manifest hoạt động tốt. |
| **TC-05** | Kiểm tra ngăn chặn truy cập chuyến xe người khác (IDOR) | **PASSED** | Hiển thị màn hình cảnh báo lỗi an ninh màu đỏ chuyên nghiệp. |
| **TC-06** | Kiểm tra chuyển trạng thái SCHEDULED ➔ BOARDING | **PASSED** | Nút Boarding hoạt động. Vô hiệu hóa khi tải. Tự reload trạng thái. |
| **TC-07** | Kiểm tra chuyển trạng thái BOARDING ➔ RUNNING | **PASSED** | Nút Running hoạt động. Trạng thái tài xế cập nhật. Tự reload. |
| **TC-08** | Kiểm tra chuyển trạng thái RUNNING ➔ COMPLETED khi còn khách | **PASSED** | Bật popup cảnh báo. Liệt kê rõ mã ghế chưa soát. Chọn "Vẫn hoàn thành" thành công. |
| **TC-09** | Kiểm tra liên kết Soát vé nhanh trên hành khách chưa check-in | **PASSED** | Chuyển hướng sang Check-in page có kèm tham số. Auto uppercase, trim, focus và scrollIntoView. |
| **TC-10** | Kiểm tra Responsive Layout trên màn hình nhỏ 375px | **PASSED** | Manifest dạng thẻ dọc sạch sẽ. Nút ghim đáy nổi bật. Không tràn ngang. |
