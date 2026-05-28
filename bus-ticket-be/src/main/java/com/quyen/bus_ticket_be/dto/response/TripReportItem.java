package com.quyen.bus_ticket_be.dto.response;

import com.fasterxml.jackson.annotation.JsonFormat;
import com.quyen.bus_ticket_be.entity.TripStatus;
import lombok.*;

import java.time.LocalDateTime;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class TripReportItem {
    private UUID tripId;
    private String tripCode;
    private String routeName;

    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime departureTime;

    private TripStatus status;
    private String statusLabel;
    private int totalSeats;
    private int bookedSeats;
    private int checkedInCount;
    private double occupancyRate;
}
