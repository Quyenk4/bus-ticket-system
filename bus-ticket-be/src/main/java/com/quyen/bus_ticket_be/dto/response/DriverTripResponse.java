package com.quyen.bus_ticket_be.dto.response;

import com.quyen.bus_ticket_be.entity.TripStatus;
import lombok.*;
import java.time.LocalDateTime;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DriverTripResponse {
    private UUID tripId;
    private String tripCode;
    private String routeName;
    private String departureStationName;
    private String arrivalStationName;
    private String busName;
    private String licensePlate;
    private String driverName;
    private LocalDateTime departureTime;
    private LocalDateTime estimatedArrivalTime;
    private TripStatus status;
    private String statusLabel;
    private int totalSeats;
    private int bookedSeats;
    private int checkedInCount;
    private int notCheckedInCount;
    private double occupancyRate;
    private boolean canBoarding;
    private boolean canRunning;
    private boolean canComplete;
}
