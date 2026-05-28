package com.quyen.bus_ticket_be.dto.response;

import lombok.*;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class TicketReportResponse {
    private long totalTickets;
    private long issuedTickets;
    private long checkedInTickets;
    private long cancelledTickets;
    private double checkInRate;
}
