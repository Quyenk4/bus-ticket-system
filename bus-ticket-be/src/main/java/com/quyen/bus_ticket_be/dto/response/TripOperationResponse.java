package com.quyen.bus_ticket_be.dto.response;

import com.quyen.bus_ticket_be.entity.TripStatus;
import lombok.*;
import java.time.LocalDateTime;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class TripOperationResponse {
    private UUID tripId;
    private String tripCode;
    private TripStatus oldStatus;
    private TripStatus newStatus;
    private String message;
    private LocalDateTime updatedAt;
}
