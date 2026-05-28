package com.quyen.bus_ticket_be.service;

import com.quyen.bus_ticket_be.dto.request.BookingRequest;
import com.quyen.bus_ticket_be.dto.response.BookingResponse;
import com.quyen.bus_ticket_be.entity.BookingStatus;
import com.quyen.bus_ticket_be.entity.BookingType;
import org.springframework.data.domain.Page;

import java.time.LocalDateTime;
import java.util.UUID;

public interface BookingService {
    Page<BookingResponse> getBookings(int page, int size, String keyword, UUID tripId, BookingStatus status, BookingType bookingType, String customerPhone, LocalDateTime createdDateFrom, LocalDateTime createdDateTo);
    BookingResponse getBookingById(UUID id);
    BookingResponse createBooking(BookingRequest request);
    BookingResponse cancelBooking(UUID id);
    BookingResponse expireBooking(UUID id);

    /**
     * @deprecated Use PaymentService.confirmCounterPayment instead after BT-PAYMENT-001
     */
    @Deprecated
    BookingResponse markPaid(UUID id);
}
