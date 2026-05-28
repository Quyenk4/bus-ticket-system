# 05-review-checklist.md

## Danh mục rà soát (Review Checklist)
- [x] Đã bảo vệ các API bằng `@PreAuthorize("hasAuthority('CUSTOMER')")`.
- [x] Đã xác minh cơ chế chống truy cập chéo dữ liệu bằng việc kiểm tra quyền sở hữu `customerId` của vé.
- [x] Giao diện đã tuân thủ thiết kế cao cấp, có hiệu ứng chuyển cảnh, trạng thái rỗng và badge an toàn.
- [x] Đã loại bỏ hoàn toàn các thông tin nhạy cảm của tài xế khỏi phản hồi DTO.
- [x] Khả năng in ấn vé và lưu trữ dưới dạng PDF hoạt động mượt mà.
- [x] Toàn bộ ứng dụng được build kiểm thử không lỗi.
