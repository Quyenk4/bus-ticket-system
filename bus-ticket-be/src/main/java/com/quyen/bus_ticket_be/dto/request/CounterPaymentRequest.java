package com.quyen.bus_ticket_be.dto.request;

import com.quyen.bus_ticket_be.entity.PaymentMethod;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.math.BigDecimal;
import java.util.UUID;

@Data
public class CounterPaymentRequest {

    @NotNull(message = "Mã booking không được để trống")
    private UUID bookingId;

    @NotNull(message = "Phương thức thanh toán không được để trống")
    private PaymentMethod method;

    @NotNull(message = "Số tiền thanh toán không được để trống")
    @DecimalMin(value = "0.0", message = "Số tiền thanh toán phải lớn hơn hoặc bằng 0")
    private BigDecimal amount;

    private String transactionRef;

    private String note;
}
