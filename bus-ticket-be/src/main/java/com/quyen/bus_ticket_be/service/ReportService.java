package com.quyen.bus_ticket_be.service;

import com.quyen.bus_ticket_be.dto.response.*;
import com.quyen.bus_ticket_be.entity.ReportGroupBy;
import com.quyen.bus_ticket_be.entity.TripStatus;

import java.time.LocalDate;

public interface ReportService {
    DashboardReportResponse getDashboard();
    RevenueReportResponse getRevenueReport(LocalDate dateFrom, LocalDate dateTo, ReportGroupBy groupBy);
    TripReportResponse getTripReport(LocalDate dateFrom, LocalDate dateTo, TripStatus status);
    TicketReportResponse getTicketReport(LocalDate dateFrom, LocalDate dateTo);
    TopRouteReportResponse getTopRoutes(LocalDate dateFrom, LocalDate dateTo, int limit);
}
