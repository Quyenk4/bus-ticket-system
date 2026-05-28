package com.quyen.bus_ticket_be.dto.response;

import lombok.*;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DriverTripSummaryResponse {
    private int totalPassengers;
    private int checkedInCount;
    private int notCheckedInCount;
    private int cancelledTicketCount;
    private int bookedSeatsCount;
    private double occupancyRate;
}
