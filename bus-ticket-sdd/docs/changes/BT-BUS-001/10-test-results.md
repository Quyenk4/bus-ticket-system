# Kết quả Kiểm thử (Test Results)

Tất cả các API được kiểm thử cục bộ (Spring Boot chạy tại cổng `8080`).

## Kết quả Tổng quan
*   **Tổng số Test Case:** 8
*   **Số lượng Pass:** 8
*   **Số lượng Fail:** 0

## Chi tiết
- Cấu trúc Response `ApiResponse<T>` chuẩn và thống nhất trên toàn bộ các Endpoint.
- Tính năng phân quyền hoạt động hoàn toàn chính xác theo thiết kế ban đầu (STAFF, DRIVER, CUSTOMER nhận lỗi `403 Forbidden` khi cố gọi API khởi tạo hoặc sửa chữa thông tin xe khách).
- Các API tạo mới xe (`POST /api/v1/buses`) đã gọi đúng `BusSeatGenerationService` để sinh sơ đồ ghế tự động. Kiểm tra chéo cho thấy logic phân bổ 2 tầng cho loại `SLEEPER` và `LIMOUSINE` đã tạo ra chính xác các object trong DB với `rowIndex`, `columnIndex` khớp với cấu hình không gian xe.
- Ràng buộc chặn việc cập nhật loại xe/số ghế (nếu có chuyến) đã được đưa vào logic và ném lỗi `BUS_HAS_TRIPS` đúng như thiết kế.
- Tính năng xóa mềm (soft delete) cho phép vô hiệu hóa (`active = false`) các xe khách đang vận hành, đồng thời đồng bộ giá trị `deletedAt` cho cả xe và tập hợp danh sách các ghế thuộc xe đó.
