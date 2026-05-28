package com.quyen.bus_ticket_be.dto.request;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.util.UUID;

@Data
public class VnpayCreateRequest {

    @NotNull(message = "Mã booking không được để trống")
    private UUID bookingId;
}
