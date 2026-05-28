package com.quyen.bus_ticket_be.dto.response;

import lombok.*;
import java.math.BigDecimal;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class RevenueReportResponse {
    private BigDecimal totalRevenue;
    private long totalPayments;
    private List<RevenueReportItem> items;
}
