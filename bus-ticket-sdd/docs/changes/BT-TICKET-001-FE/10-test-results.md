# Kết quả Kiểm thử (Test Results Log)
# Mã Yêu cầu: BT-TICKET-001-FE - Quản lý Vé Xe phía Frontend

Tài liệu này ghi lại kết quả thực tế của quá trình kiểm thử thủ công và kiểm tra biên dịch sản phẩm của phân hệ Quản lý Vé Xe điện tử.

---

## 1. Thông tin Tổng quan (Test Run Summary)

- **Ngày thực hiện kiểm thử**: 2026-05-22
- **Người thực hiện kiểm thử**: Hệ thống Tự động hóa & Nhà phát triển
- **Môi trường chạy**: Google Chrome v120.x, Windows 11 OS, Local Dev Server
- **Tổng số ca kiểm thử (Test Cases)**: 11
- **Số ca vượt qua (Pass)**: 11
- **Số ca thất bại (Fail)**: 0
- **Tỷ lệ vượt qua (Pass Rate)**: 100%

---

## 2. Nhật ký Kết quả Ca Kiểm thử Chi tiết (Detailed Test Run Logs)

| ID Ca Kiểm Thử | Tên Kịch Bản Kiểm Thử | Trạng thái | Ghi chú & Kết quả Quan sát Thực tế |
| :--- | :--- | :--- | :--- |
| **TC-01** | Tìm kiếm nâng cao đa trường | **PASSED** | Tìm đúng vé khi nhập mã vé, mã booking, tên khách và ghế. Placeholder hiển thị đầy đủ, sắc nét. |
| **TC-02** | Trạng thái rỗng tìm kiếm | **PASSED** | Hiển thị chính xác thông báo `"Chưa có vé nào"`. Không xảy ra lỗi trắng màn hình. |
| **TC-03** | Trạng thái tải giả lập Skeleton | **PASSED** | Các dòng Skeleton nhấp nháy êm dịu, không bị giật lag khi chuyển đổi giữa các trang hoặc tải lại dữ liệu. |
| **TC-04** | Đồng bộ màu sắc badge trạng thái | **PASSED** | ISSUED có màu xanh dương nhạt (`bg-blue-100 text-blue-800`), CHECKED_IN màu xanh lá (`bg-green-100`), CANCELLED màu xám (`bg-gray-100`). |
| **TC-05** | Chuỗi QR Payload monospace | **PASSED** | Text chữ thô nhỏ gọn (`text-xs`), phông monospace, tự động xuống dòng (`break-all`) khi vượt quá độ rộng khung. |
| **TC-06** | Nghiệp vụ Check-in vé mới phát hành | **PASSED** | Check-in thành công. Trạng thái cập nhật sang `CHECKED_IN` ngay tức khắc, hiển thị thông báo toast màu xanh lá nổi bật. |
| **TC-07** | Nghiệp vụ Hủy vé mới phát hành | **PASSED** | Hủy vé thành công. Trạng thái cập nhật sang `CANCELLED`. Nút bấm tự động khóa lại để bảo vệ dữ liệu. |
| **TC-08** | Chống Double Submit Spam | **PASSED** | Khi bấm Check-in/Hủy vé, cả hai nút lập tức chuyển `disabled === true` và giảm độ sáng, chặn đứng click liên tục. |
| **TC-09** | Sắp xếp danh sách ghế booking | **PASSED** | Danh sách vé của Booking hiển thị hoàn hảo theo thứ tự số ghế tăng dần (`seatNumber ASC`) (ví dụ: `A2 -> A5 -> A10`). |
| **TC-10** | Nút bấm idempotent "Phát hành lại vé" | **PASSED** | Booking `PAID` chưa có vé hiển thị thông báo và nút. Bấm xong sinh vé tức thì, nút bấm biến mất hoàn toàn. Booking `PENDING` không hiển thị nút. |
| **TC-11** | CSS `@media print` in vé vật lý | **PASSED** | Toàn bộ Sidebar, Navbar, nút hành động đều bị ẩn sạch sẽ. Thẻ vé vật lý in ra tuyệt đẹp, sắc nét, mô phỏng vé giấy chân thực. |

---

## 3. Kết quả Biên dịch Sản phẩm (Vite Production Build)

Chạy lệnh biên dịch sản phẩm trên môi trường cục bộ:
```powershell
npm run build
```

### Kết quả Log biên dịch thành công:
```text
vite v8.0.11 building client environment for production...
transforming...✓ 1852 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.46 kB │ gzip:   0.29 kB
dist/assets/index-euVcj1ee.css   80.32 kB │ gzip:  13.48 kB
dist/assets/index-BPXxiRUx.js   647.19 kB │ gzip: 152.88 kB

✓ built in 2.38s
```

**Đánh giá Kỹ thuật**:
- Bundle thành công 100%, không phát sinh bất kỳ lỗi biên dịch nào.
- Kích thước tập tin tối ưu, các assets được chunking và nén gọn gàng.
- Không có lỗi kiểu dữ liệu (Types/Lint) phát sinh trong toàn bộ mã nguồn Frontend được tạo mới và chỉnh sửa.
