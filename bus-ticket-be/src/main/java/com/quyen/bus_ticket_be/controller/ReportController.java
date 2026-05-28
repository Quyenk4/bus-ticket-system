package com.quyen.bus_ticket_be.controller;

import com.quyen.bus_ticket_be.dto.ApiResponse;
import com.quyen.bus_ticket_be.dto.response.*;
import com.quyen.bus_ticket_be.entity.ReportGroupBy;
import com.quyen.bus_ticket_be.entity.TripStatus;
import com.quyen.bus_ticket_be.exception.AppException;
import com.quyen.bus_ticket_be.exception.ErrorCode;
import com.quyen.bus_ticket_be.service.ReportService;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;

@RestController
@RequestMapping("/api/v1/reports")
@RequiredArgsConstructor
public class ReportController {

    private final ReportService reportService;

    @GetMapping("/dashboard")
    @PreAuthorize("hasAnyAuthority('ADMIN', 'STAFF')")
    public ApiResponse<DashboardReportResponse> getDashboard() {
        DashboardReportResponse dashboard = reportService.getDashboard();
        return ApiResponse.success(dashboard, "Lấy thông tin dashboard thành công");
    }

    @GetMapping("/revenue")
    @PreAuthorize("hasAnyAuthority('ADMIN', 'STAFF')")
    public ApiResponse<RevenueReportResponse> getRevenueReport(
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate dateFrom,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate dateTo,
            @RequestParam(required = false) String groupBy) {

        ReportGroupBy groupByEnum = ReportGroupBy.DAILY;
        if (groupBy != null) {
            try {
                groupByEnum = ReportGroupBy.valueOf(groupBy.toUpperCase());
            } catch (IllegalArgumentException e) {
                throw new AppException(ErrorCode.INVALID_REPORT_GROUP_BY);
            }
        }

        RevenueReportResponse report = reportService.getRevenueReport(dateFrom, dateTo, groupByEnum);
        return ApiResponse.success(report, "Lấy báo cáo doanh thu thành công");
    }

    @GetMapping("/trips")
    @PreAuthorize("hasAnyAuthority('ADMIN', 'STAFF')")
    public ApiResponse<TripReportResponse> getTripReport(
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate dateFrom,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate dateTo,
            @RequestParam(required = false) TripStatus status) {

        TripReportResponse report = reportService.getTripReport(dateFrom, dateTo, status);
        return ApiResponse.success(report, "Lấy báo cáo vận hành chuyến xe thành công");
    }

    @GetMapping("/tickets")
    @PreAuthorize("hasAnyAuthority('ADMIN', 'STAFF')")
    public ApiResponse<TicketReportResponse> getTicketReport(
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate dateFrom,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate dateTo) {

        TicketReportResponse report = reportService.getTicketReport(dateFrom, dateTo);
        return ApiResponse.success(report, "Lấy báo cáo vé xe thành công");
    }

    @GetMapping("/top-routes")
    @PreAuthorize("hasAnyAuthority('ADMIN', 'STAFF')")
    public ApiResponse<TopRouteReportResponse> getTopRoutes(
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate dateFrom,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate dateTo,
            @RequestParam(required = false, defaultValue = "5") int limit) {

        TopRouteReportResponse report = reportService.getTopRoutes(dateFrom, dateTo, limit);
        return ApiResponse.success(report, "Lấy báo cáo tuyến đường hàng đầu thành công");
    }
}
