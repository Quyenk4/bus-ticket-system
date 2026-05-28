package com.quyen.bus_ticket_be.controller;

import com.quyen.bus_ticket_be.dto.ApiResponse;
import com.quyen.bus_ticket_be.dto.request.BookingRequest;
import com.quyen.bus_ticket_be.dto.response.BookingResponse;
import com.quyen.bus_ticket_be.entity.BookingStatus;
import com.quyen.bus_ticket_be.entity.BookingType;
import com.quyen.bus_ticket_be.service.BookingService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/bookings")
@RequiredArgsConstructor
public class BookingController {

    private final BookingService bookingService;

    @GetMapping
    @PreAuthorize("hasAnyAuthority('ADMIN', 'STAFF')")
    public ApiResponse<Page<BookingResponse>> getBookings(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) UUID tripId,
            @RequestParam(required = false) BookingStatus status,
            @RequestParam(required = false) BookingType bookingType,
            @RequestParam(required = false) String customerPhone,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime createdDateFrom,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime createdDateTo
    ) {
        Page<BookingResponse> bookings = bookingService.getBookings(
                page, size, keyword, tripId, status, bookingType, customerPhone, createdDateFrom, createdDateTo);
        return ApiResponse.<Page<BookingResponse>>builder()
                .status("success")
                .message("Lấy danh sách booking thành công")
                .data(bookings)
                .build();
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyAuthority('ADMIN', 'STAFF')")
    public ApiResponse<BookingResponse> getBookingById(@PathVariable UUID id) {
        return ApiResponse.<BookingResponse>builder()
                .status("success")
                .message("Lấy thông tin booking thành công")
                .data(bookingService.getBookingById(id))
                .build();
    }

    @PostMapping
    @PreAuthorize("hasAnyAuthority('ADMIN', 'STAFF')")
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<BookingResponse> createBooking(@Valid @RequestBody BookingRequest request) {
        return ApiResponse.<BookingResponse>builder()
                .status("success")
                .message("Tạo booking thành công")
                .data(bookingService.createBooking(request))
                .build();
    }

    @PatchMapping("/{id}/cancel")
    @PreAuthorize("hasAnyAuthority('ADMIN', 'STAFF')")
    public ApiResponse<BookingResponse> cancelBooking(@PathVariable UUID id) {
        return ApiResponse.<BookingResponse>builder()
                .status("success")
                .message("Hủy booking thành công")
                .data(bookingService.cancelBooking(id))
                .build();
    }

    @PatchMapping("/{id}/expire")
    @PreAuthorize("hasAnyAuthority('ADMIN', 'STAFF')")
    public ApiResponse<BookingResponse> expireBooking(@PathVariable UUID id) {
        return ApiResponse.<BookingResponse>builder()
                .status("success")
                .message("Cập nhật trạng thái hết hạn thành công")
                .data(bookingService.expireBooking(id))
                .build();
    }

    /**
     * @deprecated Use PaymentController counter payment endpoints instead after BT-PAYMENT-001
     */
    @PatchMapping("/{id}/mark-paid")
    @PreAuthorize("hasAnyAuthority('ADMIN', 'STAFF')")
    @Deprecated
    public ApiResponse<BookingResponse> markPaid(@PathVariable UUID id) {
        return ApiResponse.<BookingResponse>builder()
                .status("success")
                .message("Xác nhận thanh toán thành công")
                .data(bookingService.markPaid(id))
                .build();
    }
}
