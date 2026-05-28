# 11-traceability.md: Ma trận truy vết giao diện BT-CHECKIN-001-FE

Ma trận ánh xạ các yêu cầu nghiệp vụ giao diện soát vé đến các thành phần cài đặt và ca kiểm chứng hộp đen tương ứng:

## Bảng Ma trận Truy vết (Traceability Matrix)

| Mã yêu cầu | Mô tả yêu cầu giao diện | Thành phần mã nguồn FE cài đặt | Ca kiểm thử kiểm chứng (Test Case) |
| :--- | :--- | :--- | :--- |
| **REQ-FE-01** | Bật camera quét mã QR ưu tiên camera sau di động | `CheckInScannerPage.startScanner`, `facingMode: "environment"` | Ca kiểm thử 1, Ca kiểm thử 2 |
| **REQ-FE-02** | Khóa quét đa luồng tránh spam Preview | `CheckInScannerPage` state `isScanningLocked` và stop camera lập tức | Ca kiểm thử 3 |
| **REQ-FE-03** | Đọc trước thông tin vé xem trước (Preview) | `CheckInScannerPage.handlePreview`, `CheckInPreviewResponse` DTO | Ca kiểm thử 4 |
| **REQ-FE-04** | Xác nhận check-in, màn hình xanh lá báo Thành công | `CheckInScannerPage.handleConfirmQr`, Green Result Banner | Ca kiểm thử 5 |
| **REQ-FE-05** | Xác nhận thất bại, màn hình đỏ báo lỗi Việt hóa | `CheckInScannerPage.handleConfirmQr`, Red Error Banner | Ca kiểm thử 6 |
| **REQ-FE-06** | Hỗ trợ soát vé tiếp theo tự bật lại camera | `CheckInScannerPage.handleScanNext` | Ca kiểm thử 7 |
| **REQ-FE-07** | Hộp nhập mã thủ công viết thường tự viết hoa | `CheckInScannerPage` input `manualCode` uppercase conversion | Ca kiểm thử 8 |
| **REQ-FE-08** | Phân quyền tuyến đường soát vé và Sidebar | `App.jsx`, `InternalSidebar.jsx` integrate `useAuth` role checks | Ca kiểm thử 9, Ca kiểm thử 10 |
| **REQ-FE-09** | Bảng đối soát lịch sử check-in logs | `CheckInLogsPage.jsx` | Ca kiểm thử 10 |
