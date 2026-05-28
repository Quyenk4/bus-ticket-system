# Kết quả Kiểm thử Hệ thống - BT-MAP-001

Báo cáo chi tiết kết quả chạy kiểm thử tự động (Unit Tests) của hệ thống.

---

## 1. Kết quả Kiểm thử Tổng quan
* **Tổng số ca kiểm thử (Total Tests Run)**: `46`
* **Số ca thành công (Pass)**: `46`
* **Số ca thất bại (Failures)**: `0`
* **Số ca gặp lỗi (Errors)**: `0`
* **Thời gian thực hiện**: `~2 phút 58 giây`
* **Trạng thái**: **BUILD SUCCESS**

---

## 2. Chi tiết các kiểm thử Bản đồ & Tọa độ mới

### 2.1. Lớp kiểm thử `MapUrlHelperTest`
* **`testGenerateGoogleMapUrl_ValidCoordinates`**: **THÀNH CÔNG** (Xác nhận phát sinh URL chuẩn không chứa khoảng trắng).
* **`testGenerateGoogleMapUrl_NegativeCoordinates`**: **THÀNH CÔNG** (Xác nhận tọa độ âm ở Nam/Tây bán cầu chuyển đổi chính xác).
* **`testGenerateGoogleMapUrl_NullCoordinates`**: **THÀNH CÔNG** (Xử lý an toàn giá trị rỗng).
* **`testValidateCoordinatesPair_IncompleteCoordinates`**: **THÀNH CÔNG** (Ném ra lỗi `IllegalArgumentException` chính xác kèm thông điệp tiếng Việt khi thông tin tọa độ bị khuyết).

### 2.2. Lớp kiểm thử `StationServiceMapTest`
* **`testCreateStation_WithIncompleteCoordinates_ShouldThrowException`**: **THÀNH CÔNG** (Chặn tạo mới bến xe lệch cặp tọa độ từ tầng nghiệp vụ).
* **`testCreateStation_WithCompleteCoordinates_ShouldMapCorrectly`**: **THÀNH CÔNG** (Lưu tọa độ `BigDecimal` và tự sinh `mapUrl` chính xác).
* **`testUpdateStation_WithIncompleteCoordinates_ShouldThrowException`**: **THÀNH CÔNG** (Chặn cập nhật bến xe lệch cặp tọa độ từ tầng nghiệp vụ).
