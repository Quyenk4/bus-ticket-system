package com.quyen.bus_ticket_be.service;

import com.quyen.bus_ticket_be.dto.response.GenerateTicketsResponse;
import com.quyen.bus_ticket_be.dto.response.TicketResponse;
import com.quyen.bus_ticket_be.entity.TicketStatus;
import org.springframework.data.domain.Page;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

public interface TicketService {
    Page<TicketResponse> getTickets(int page, int size, String keyword, UUID bookingId, UUID tripId,
                                    TicketStatus status, String customerPhone,
                                    LocalDateTime departureDateFrom, LocalDateTime departureDateTo);
    TicketResponse getTicketById(UUID id);
    List<TicketResponse> getTicketsByBooking(UUID bookingId);
    TicketResponse getTicketByCode(String code);
    GenerateTicketsResponse generateTicketsForBooking(UUID bookingId);
    TicketResponse checkInTicket(UUID id);
    TicketResponse cancelTicket(UUID id);
}
