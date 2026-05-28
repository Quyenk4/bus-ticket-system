# 01-sources.md: Danh sách File Nguồn BT-REPORT-001

Dưới đây là các tệp mã nguồn được tạo mới và chỉnh sửa để triển khai phân hệ Báo cáo & Thống kê backend:

## 1. Tệp tạo mới (New Files)
- Enums:
  - [ReportGroupBy.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/entity/ReportGroupBy.java)
- DTOs:
  - [DashboardReportResponse.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/dto/response/DashboardReportResponse.java)
  - [RevenueReportItem.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/dto/response/RevenueReportItem.java)
  - [RevenueReportResponse.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/dto/response/RevenueReportResponse.java)
  - [TripReportItem.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/dto/response/TripReportItem.java)
  - [TripReportResponse.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/dto/response/TripReportResponse.java)
  - [TicketReportResponse.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/dto/response/TicketReportResponse.java)
  - [TopRouteReportItem.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/dto/response/TopRouteReportItem.java)
  - [TopRouteReportResponse.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/dto/response/TopRouteReportResponse.java)
- Service Layer:
  - [ReportService.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/service/ReportService.java)
  - [ReportServiceImpl.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/service/impl/ReportServiceImpl.java)
- Controller Layer:
  - [ReportController.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/controller/ReportController.java)
- Integration Tests:
  - [ReportControllerTests.java](file:///c:/Doan/bus-ticket-be/src/test/java/com/quyen/bus_ticket_be/ReportControllerTests.java)

## 2. Tệp chỉnh sửa (Modified Files)
- Exception Layer:
  - [ErrorCode.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/exception/ErrorCode.java)
- Repositories:
  - [PaymentRepository.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/repository/PaymentRepository.java)
  - [BookingRepository.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/repository/BookingRepository.java)
  - [TicketRepository.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/repository/TicketRepository.java)
  - [TripRepository.java](file:///c:/Doan/bus-ticket-be/src/main/java/com/quyen/bus_ticket_be/repository/TripRepository.java)
