package com.quyen.bus_ticket_be.dto.request;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.util.UUID;

@Data
public class CustomerVnpayCreateRequest {

    @NotNull(message = "Booking ID khong duoc de trong")
    private UUID bookingId;
}
