package com.quyen.bus_ticket_be.dto.response;

import com.quyen.bus_ticket_be.entity.TicketStatus;
import lombok.*;
import java.time.LocalDateTime;
import java.util.UUID;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CheckInPreviewResponse {
    private UUID ticketId;
    private String ticketCode;
    private String bookingCode;
    private String tripCode;
    private String routeName;
    private String passengerName;
    private String passengerPhone;
    private String seatNumber;
    private TicketStatus status;
    private String statusLabel;
    private LocalDateTime departureTime;
    private LocalDateTime estimatedArrivalTime;
}
