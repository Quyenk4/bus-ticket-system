package com.quyen.bus_ticket_be.service;

import com.quyen.bus_ticket_be.dto.response.CustomerTicketDetailResponse;
import com.quyen.bus_ticket_be.dto.response.CustomerTicketListResponse;

import java.util.List;
import java.util.UUID;

public interface CustomerTicketService {
    List<CustomerTicketListResponse> getMyTickets(String currentUserEmail);
    CustomerTicketDetailResponse getMyTicketDetail(UUID ticketId, String currentUserEmail);
    void cancelTicket(UUID ticketId, String currentUserEmail);
}
