package com.quyen.bus_ticket_be.dto.response;

import lombok.*;
import java.util.List;
import java.util.UUID;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class GenerateTicketsResponse {
    private UUID bookingId;
    private String bookingCode;
    private int generatedCount;
    private List<TicketResponse> tickets;
}
