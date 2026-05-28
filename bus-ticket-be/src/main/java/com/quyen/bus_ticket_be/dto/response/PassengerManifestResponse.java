package com.quyen.bus_ticket_be.dto.response;

import lombok.*;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PassengerManifestResponse {
    private UUID tripId;
    private String tripCode;
    private String routeName;
    private LocalDateTime departureTime;
    private String status;
    private int totalPassengers;
    private int checkedInCount;
    private int notCheckedInCount;
    private List<PassengerManifestItemResponse> passengers;
}
