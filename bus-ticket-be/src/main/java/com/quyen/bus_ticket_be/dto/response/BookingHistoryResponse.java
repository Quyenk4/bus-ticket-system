package com.quyen.bus_ticket_be.dto.response;

import com.quyen.bus_ticket_be.entity.BookingStatus;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class BookingHistoryResponse {
    private UUID bookingId;
    private String bookingCode;
    private String routeName;
    private LocalDateTime departureTime;
    private BigDecimal totalAmount;
    private BookingStatus bookingStatus;
}
