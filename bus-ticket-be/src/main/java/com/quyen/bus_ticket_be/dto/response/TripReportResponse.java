package com.quyen.bus_ticket_be.dto.response;

import lombok.*;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class TripReportResponse {
    private long totalTrips;
    private long scheduledTrips;
    private long boardingTrips;
    private long runningTrips;
    private long completedTrips;
    private long cancelledTrips;
    private List<TripReportItem> items;
}
