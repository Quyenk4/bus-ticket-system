# 10-test-results.md

## Kết quả kiểm thử (Test Results)
- **Backend**: `mvn clean test` hoàn thành 68/68 test cases thành công, tỷ lệ thành công 100%. Không có lỗi phát sinh.
- **Frontend**: `npm run build` thành công, tạo ra các chunk minified hoạt động trơn tru mà không có cảnh báo nghiêm trọng.
- **Kiểm thử quyền sở hữu**: Khách hàng A truy cập vé của Khách hàng B bị trả về mã lỗi 403 Forbidden chính xác từ máy chủ và frontend kết xuất màn hình thông báo an toàn.
