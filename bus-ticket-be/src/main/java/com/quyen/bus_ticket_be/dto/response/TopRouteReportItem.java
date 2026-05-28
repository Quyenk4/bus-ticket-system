package com.quyen.bus_ticket_be.dto.response;

import lombok.*;
import java.math.BigDecimal;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class TopRouteReportItem {
    private UUID routeId;
    private String routeName;
    private long ticketsSold;
    private BigDecimal revenue;
    private double occupancyRate;
}
