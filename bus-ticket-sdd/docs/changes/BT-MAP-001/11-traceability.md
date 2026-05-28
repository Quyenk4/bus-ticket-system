# Bảng Truy vết Yêu cầu & Thiết kế - BT-MAP-001

Bảng ánh xạ chi tiết giữa yêu cầu nghiệp vụ, mã nguồn triển khai và kịch bản kiểm thử.

---

## Ma trận Truy vết (Traceability Matrix)

| Yêu cầu nghiệp vụ (Business Rule) | Tệp tin Triển khai (Implementation File) | Ca Kiểm thử tương ứng (Unit / Blackbox Test Case) | Trạng thái (Status) |
| :--- | :--- | :--- | :---: |
| Sử dụng kiểu dữ liệu `BigDecimal` có độ chính xác `DECIMAL(10, 7)` | `Station.java`, `PickupPoint.java`, `DropoffPoint.java` | `MapUrlHelperTest.java` | **ĐÃ HOÀN THÀNH** |
| Định dạng Google Maps URL chuẩn: `https://www.google.com/maps?q={lat},{lng}` | `MapUrlHelper.java` (hàm `generateGoogleMapUrl`) | `testGenerateGoogleMapUrl_ValidCoordinates` | **ĐÃ HOÀN THÀNH** |
| Hỗ trợ tọa độ âm (Tây/Nam Bán cầu) | `MapUrlHelper.java` | `testGenerateGoogleMapUrl_NegativeCoordinates` | **ĐÃ HOÀN THÀNH** |
| Xác thực chéo: Nếu nhập một tọa độ, bắt buộc phải cung cấp cả hai | `MapUrlHelper.java` (hàm `validateCoordinatesPair`) | `testValidateCoordinatesPair_IncompleteCoordinates`, `testCreateStation_WithIncompleteCoordinates_ShouldThrowException` | **ĐÃ HOÀN THÀNH** |
| An toàn dữ liệu: Nếu khuyết tọa độ, trả về `mapUrl = null` không gây lỗi | `MapUrlHelper.java` (hàm `generateGoogleMapUrl`) | `testGenerateGoogleMapUrl_NullCoordinates` | **ĐÃ HOÀN THÀNH** |
| Điểm cuối đặc quyền xem vị trí bến xe: `GET /api/v1/stations/{id}/map` | `StationController.java` (hàm `getStationMap`) | `TC-BB-06`, `TC-BB-07` | **ĐÃ HOÀN THÀNH** |
| Ngăn ngừa định dạng ký tự mũ khoa học khi serialize | `MapUrlHelper.java` (sử dụng `.toPlainString()`) | `testGenerateGoogleMapUrl_ValidCoordinates` | **ĐÃ HOÀN THÀNH** |
