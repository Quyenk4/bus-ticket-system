package com.quyen.bus_ticket_be.dto.response;

import com.quyen.bus_ticket_be.entity.CheckInResult;
import com.quyen.bus_ticket_be.entity.TicketStatus;
import lombok.*;
import java.time.LocalDateTime;
import java.util.UUID;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CheckInResponse {
    private UUID ticketId;
    private String ticketCode;
    private String bookingCode;
    private String tripCode;
    private String routeName;
    private String passengerName;
    private String passengerPhone;
    private String seatNumber;
    private TicketStatus status;
    private LocalDateTime checkedInAt;
    private CheckInResult result;
    private String message;
}
