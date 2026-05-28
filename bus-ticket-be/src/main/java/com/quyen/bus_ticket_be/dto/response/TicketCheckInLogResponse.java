package com.quyen.bus_ticket_be.dto.response;

import com.quyen.bus_ticket_be.entity.CheckInResult;
import lombok.*;
import java.time.LocalDateTime;
import java.util.UUID;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class TicketCheckInLogResponse {
    private UUID id;
    private UUID ticketId;
    private String ticketCode;
    private String tripCode;
    private String seatNumber;
    private String qrPayload;
    private CheckInResult result;
    private String message;
    private UUID checkedInByUserId;
    private String checkedInByName;
    private String checkedInByRole;
    private LocalDateTime checkedInAt;
    private LocalDateTime createdAt;
}
