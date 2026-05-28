package com.quyen.bus_ticket_be.controller;

import com.quyen.bus_ticket_be.dto.ApiResponse;
import com.quyen.bus_ticket_be.dto.response.CustomerTicketDetailResponse;
import com.quyen.bus_ticket_be.dto.response.CustomerTicketListResponse;
import com.quyen.bus_ticket_be.service.CustomerTicketService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/customer/tickets")
@RequiredArgsConstructor
@PreAuthorize("hasAuthority('CUSTOMER')")
public class CustomerTicketController {

    private final CustomerTicketService customerTicketService;

    @GetMapping
    public ApiResponse<List<CustomerTicketListResponse>> getMyTickets(Authentication authentication) {
        List<CustomerTicketListResponse> response = customerTicketService.getMyTickets(authentication.getName());
        return ApiResponse.success(response, "Lấy danh sách vé thành công");
    }

    @GetMapping("/{ticketId}")
    public ApiResponse<CustomerTicketDetailResponse> getMyTicketDetail(
            @PathVariable UUID ticketId,
            Authentication authentication) {
        CustomerTicketDetailResponse response = customerTicketService.getMyTicketDetail(ticketId, authentication.getName());
        return ApiResponse.success(response, "Lấy chi tiết vé thành công");
    }

    @PostMapping("/{ticketId}/cancel")
    public ApiResponse<Void> cancelTicket(
            @PathVariable UUID ticketId,
            Authentication authentication) {
        customerTicketService.cancelTicket(ticketId, authentication.getName());
        return ApiResponse.success(null, "Yêu cầu hủy vé đã được ghi nhận. Nhân viên sẽ xử lý hoàn tiền thủ công.");
    }
}
