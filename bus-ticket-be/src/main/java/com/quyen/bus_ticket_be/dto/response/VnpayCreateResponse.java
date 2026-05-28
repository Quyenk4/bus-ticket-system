package com.quyen.bus_ticket_be.dto.response;

import com.quyen.bus_ticket_be.entity.PaymentStatus;
import lombok.*;

import java.util.UUID;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class VnpayCreateResponse {
    private UUID paymentId;
    private String paymentUrl;
    private String paymentCode;
    private PaymentStatus status;
}
