package com.quyen.bus_ticket_be.dto.response;

import lombok.*;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class TopRouteReportResponse {
    private List<TopRouteReportItem> items;
}
