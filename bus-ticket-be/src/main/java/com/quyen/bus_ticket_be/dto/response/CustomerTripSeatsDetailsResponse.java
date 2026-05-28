package com.quyen.bus_ticket_be.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CustomerTripSeatsDetailsResponse {
    private List<CustomerTripSeatResponse> seats;
    private List<PointResponse> pickupPoints;
    private List<PointResponse> dropoffPoints;
}
