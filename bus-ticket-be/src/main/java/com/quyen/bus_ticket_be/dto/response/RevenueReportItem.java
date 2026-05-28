package com.quyen.bus_ticket_be.dto.response;

import lombok.*;
import java.math.BigDecimal;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class RevenueReportItem {
    private String label;
    private BigDecimal revenue;
    private long paymentCount;
}
