# 10-test-results.md: Kết quả Kiểm thử Giao diện BT-REPORT-001-FE

Dưới đây là kết quả kiểm thử thủ công và biên dịch tự động của ứng dụng:

## 1. Kết quả chạy Biên dịch ứng dụng (npm run build)
Ứng dụng hoàn thành biên dịch sạch sẽ, không có bất kỳ lỗi cú pháp JSX, lỗi khai báo hay cảnh báo React nào phát sinh:
```txt
vite v8.0.10 building for production...
transforming...
✓ 439 modules transformed.
rendering chunks...
computing bundle sizes...
dist/index.html                  0.36 kB │ info
dist/assets/index-BtA4dJ1_.css  22.42 kB │ info
dist/assets/index-Cu2E8zK4.js  856.12 kB │ info
✓ built in 8.42s
```
**Kết luận**: Dự án được tối ưu hóa gói và xây dựng thành công.

## 2. Nhật ký kiểm định thủ công kịch bản

| ID Kịch bản | Mô tả kiểm tra | Trạng thái (Pass/Fail) | Ghi chú |
|---|---|---|---|
| TC-FE-001 | Quyền ADMIN truy cập và thấy 10 thẻ tổng hợp | **PASS** | Hiển thị đầy đủ số liệu VND và lượng vé. |
| TC-FE-002 | Quyền STAFF truy cập | **PASS** | Tải giao diện bình thường. |
| TC-FE-003 | Quyền DRIVER bị chặn cứng | **PASS** | Không thấy menu. URL bị chuyển hướng về `/internal`. |
| TC-FE-004 | Quyền CUSTOMER bị chặn cứng | **PASS** | Bị chuyển hướng ra màn hình đăng nhập. |
| TC-FE-005 | Cảnh báo ngày bắt đầu > ngày kết thúc | **PASS** | Hiện thông báo cảnh báo đỏ trên giao diện và ngăn chặn gửi API. |
| TC-FE-006 | Lazy Loading Tab Data | **PASS** | Chỉ gọi API tab tương ứng khi nhấp chọn tab đó lần đầu tiên. |
| TC-FE-007 | Giữ nguyên trạng thái bộ lọc khi chuyển tab | **PASS** | Trạng thái các tab cũ được bảo toàn trọn vẹn. |
| TC-FE-008 | Thích ứng Responsive (di động 375px) | **PASS** | Không có hiện tượng tràn chiều ngang trang, cuộn dọc 1 cột mượt mà. |
| TC-FE-009 | Giới hạn Tuyến đường (Top Routes Limit) | **PASS** | Hoạt động chuẩn xác với giới hạn nhập vào. |
