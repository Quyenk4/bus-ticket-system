package com.quyen.bus_ticket_be.dto.response;

import com.quyen.bus_ticket_be.entity.TicketStatus;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PassengerManifestItemResponse {
    private UUID ticketId;
    private String ticketCode;
    private String bookingCode;
    private String passengerName;
    private String passengerPhone;
    private String seatNumber;
    private TicketStatus ticketStatus;
    private String ticketStatusLabel;
    private LocalDateTime checkedInAt;
    private BigDecimal price;
}
