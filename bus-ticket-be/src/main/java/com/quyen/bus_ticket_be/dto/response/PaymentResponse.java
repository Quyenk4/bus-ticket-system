package com.quyen.bus_ticket_be.dto.response;

import com.fasterxml.jackson.annotation.JsonFormat;
import com.quyen.bus_ticket_be.entity.PaymentMethod;
import com.quyen.bus_ticket_be.entity.PaymentProvider;
import com.quyen.bus_ticket_be.entity.PaymentStatus;
import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PaymentResponse {

    private UUID id;
    private String code;
    private UUID bookingId;
    private String bookingCode;
    private String customerName;
    private String customerPhone;
    private BigDecimal amount;
    private PaymentMethod method;
    private String methodLabel;
    private PaymentProvider provider;
    private String providerLabel;
    private PaymentStatus status;
    private String statusLabel;
    private String transactionRef;

    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime paidAt;

    private String note;

    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime createdAt;

    @JsonFormat(pattern = "yyyy-MM-dd HH:mm:ss")
    private LocalDateTime updatedAt;

    // Added fields for frontend ease of rendering
    private String bookingStatus;
    private String bookingType;
    private String tripCode;
    private String routeName;
}
