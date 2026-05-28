package com.quyen.bus_ticket_be.controller;

import com.quyen.bus_ticket_be.dto.ApiResponse;
import com.quyen.bus_ticket_be.dto.response.GenerateTicketsResponse;
import com.quyen.bus_ticket_be.dto.response.TicketResponse;
import com.quyen.bus_ticket_be.entity.TicketStatus;
import com.quyen.bus_ticket_be.service.TicketService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/tickets")
@RequiredArgsConstructor
public class TicketController {

    private final TicketService ticketService;

    @GetMapping
    @PreAuthorize("hasAnyAuthority('ADMIN', 'STAFF')")
    public ApiResponse<Page<TicketResponse>> getTickets(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) UUID bookingId,
            @RequestParam(required = false) UUID tripId,
            @RequestParam(required = false) TicketStatus status,
            @RequestParam(required = false) String customerPhone,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime departureDateFrom,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime departureDateTo
    ) {
        Page<TicketResponse> tickets = ticketService.getTickets(
                page, size, keyword, bookingId, tripId, status, customerPhone, departureDateFrom, departureDateTo);
        return ApiResponse.<Page<TicketResponse>>builder()
                .status("success")
                .message("Lấy danh sách vé xe thành công")
                .data(tickets)
                .build();
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyAuthority('ADMIN', 'STAFF')")
    public ApiResponse<TicketResponse> getTicketById(@PathVariable UUID id) {
        TicketResponse ticket = ticketService.getTicketById(id);
        return ApiResponse.<TicketResponse>builder()
                .status("success")
                .message("Lấy chi tiết vé xe thành công")
                .data(ticket)
                .build();
    }

    @GetMapping("/booking/{bookingId}")
    @PreAuthorize("hasAnyAuthority('ADMIN', 'STAFF')")
    public ApiResponse<List<TicketResponse>> getTicketsByBooking(@PathVariable UUID bookingId) {
        List<TicketResponse> tickets = ticketService.getTicketsByBooking(bookingId);
        return ApiResponse.<List<TicketResponse>>builder()
                .status("success")
                .message("Lấy danh sách vé theo booking thành công")
                .data(tickets)
                .build();
    }

    @GetMapping("/code/{code}")
    @PreAuthorize("hasAnyAuthority('ADMIN', 'STAFF', 'DRIVER')")
    public ApiResponse<TicketResponse> getTicketByCode(@PathVariable String code) {
        TicketResponse ticket = ticketService.getTicketByCode(code);
        return ApiResponse.<TicketResponse>builder()
                .status("success")
                .message("Lấy thông tin vé theo mã thành công")
                .data(ticket)
                .build();
    }

    @PostMapping("/generate/{bookingId}")
    @PreAuthorize("hasAnyAuthority('ADMIN', 'STAFF')")
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<GenerateTicketsResponse> generateTicketsForBooking(@PathVariable UUID bookingId) {
        GenerateTicketsResponse result = ticketService.generateTicketsForBooking(bookingId);
        return ApiResponse.<GenerateTicketsResponse>builder()
                .status("success")
                .message("Xuất vé cho booking thành công")
                .data(result)
                .build();
    }

    @PatchMapping("/{id}/check-in")
    @PreAuthorize("hasAnyAuthority('ADMIN', 'STAFF', 'DRIVER')")
    public ApiResponse<TicketResponse> checkInTicket(@PathVariable UUID id) {
        TicketResponse ticket = ticketService.checkInTicket(id);
        return ApiResponse.<TicketResponse>builder()
                .status("success")
                .message("Soát vé thành công")
                .data(ticket)
                .build();
    }

    @PatchMapping("/{id}/cancel")
    @PreAuthorize("hasAnyAuthority('ADMIN', 'STAFF')")
    public ApiResponse<TicketResponse> cancelTicket(@PathVariable UUID id) {
        TicketResponse ticket = ticketService.cancelTicket(id);
        return ApiResponse.<TicketResponse>builder()
                .status("success")
                .message("Hủy vé xe thành công")
                .data(ticket)
                .build();
    }
}
