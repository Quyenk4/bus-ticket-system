package com.quyen.bus_ticket_be.dto.response;

import lombok.*;
import java.math.BigDecimal;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DashboardReportResponse {
    private BigDecimal totalRevenueToday;
    private BigDecimal totalRevenueThisMonth;
    private long totalBookingsToday;
    private long totalTicketsSoldToday;
    private long totalTripsToday;
    private long totalCompletedTripsToday;
    private long totalCheckedInToday;
    private long totalPendingPayments;
    private long totalActiveTrips;
    private double occupancyRateToday;
}
