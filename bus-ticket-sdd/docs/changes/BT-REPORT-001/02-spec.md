# 02-spec.md: Đặc tả Kỹ thuật API & DTOs BT-REPORT-001

## 1. REST Endpoints

### 1.1 Dashboard Overview
- **HTTP Method**: `GET`
- **Path**: `/api/v1/reports/dashboard`
- **Quyền truy cập**: `ADMIN`, `STAFF`
- **Mô tả**: Lấy các số liệu thống kê tổng hợp và nhanh cho ngày hôm nay và tháng hiện hành.
- **Phản hồi**: `ApiResponse<DashboardReportResponse>`

### 1.2 Báo cáo doanh thu
- **HTTP Method**: `GET`
- **Path**: `/api/v1/reports/revenue`
- **Quyền truy cập**: `ADMIN`, `STAFF`
- **Tham số Request**:
  - `dateFrom` (LocalDate, ISO Date, optional)
  - `dateTo` (LocalDate, ISO Date, optional)
  - `groupBy` (String: `DAILY` | `MONTHLY` | `ROUTE`, optional, default `DAILY`)
- **Phản hồi**: `ApiResponse<RevenueReportResponse>`

### 1.3 Báo cáo vận hành chuyến đi
- **HTTP Method**: `GET`
- **Path**: `/api/v1/reports/trips`
- **Quyền truy cập**: `ADMIN`, `STAFF`
- **Tham số Request**:
  - `dateFrom` (LocalDate, ISO Date, optional)
  - `dateTo` (LocalDate, ISO Date, optional)
  - `status` (TripStatus: `SCHEDULED` | `BOARDING` | `RUNNING` | `COMPLETED` | `CANCELLED`, optional)
- **Phản hồi**: `ApiResponse<TripReportResponse>`

### 1.4 Báo cáo vé xe và soát vé (Check-in)
- **HTTP Method**: `GET`
- **Path**: `/api/v1/reports/tickets`
- **Quyền truy cập**: `ADMIN`, `STAFF`
- **Tham số Request**:
  - `dateFrom` (LocalDate, ISO Date, optional)
  - `dateTo` (LocalDate, ISO Date, optional)
- **Phản hồi**: `ApiResponse<TicketReportResponse>`

### 1.5 Báo cáo tuyến đường hàng đầu (Top Routes)
- **HTTP Method**: `GET`
- **Path**: `/api/v1/reports/top-routes`
- **Quyền truy cập**: `ADMIN`, `STAFF`
- **Tham số Request**:
  - `dateFrom` (LocalDate, ISO Date, optional)
  - `dateTo` (LocalDate, ISO Date, optional)
  - `limit` (int, optional, default 5)
- **Phản hồi**: `ApiResponse<TopRouteReportResponse>`

---

## 2. Mã lỗi phân hệ Báo cáo
- **`INVALID_REPORT_DATE_RANGE`**:
  - HTTP Status: `400 Bad Request`
  - JSON Body:
    ```json
    {
      "status": "error",
      "message": "Ngày bắt đầu không được lớn hơn ngày kết thúc",
      "data": null,
      "errors": null,
      "timestamp": "2026-05-24T13:45:00Z"
    }
    ```
- **`INVALID_REPORT_GROUP_BY`**:
  - HTTP Status: `400 Bad Request`
  - JSON Body:
    ```json
    {
      "status": "error",
      "message": "Kiểu nhóm báo cáo không hợp lệ",
      "data": null,
      "errors": null,
      "timestamp": "2026-05-24T13:45:00Z"
    }
    ```
