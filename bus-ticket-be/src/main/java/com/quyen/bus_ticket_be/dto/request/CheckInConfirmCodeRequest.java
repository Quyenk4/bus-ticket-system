package com.quyen.bus_ticket_be.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CheckInConfirmCodeRequest {
    @NotBlank(message = "Mã vé không được để trống")
    private String ticketCode;
}
