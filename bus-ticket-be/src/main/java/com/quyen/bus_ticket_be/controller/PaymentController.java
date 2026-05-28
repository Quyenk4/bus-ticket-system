package com.quyen.bus_ticket_be.controller;

import com.quyen.bus_ticket_be.dto.ApiResponse;
import com.quyen.bus_ticket_be.dto.request.CounterPaymentRequest;
import com.quyen.bus_ticket_be.dto.request.VnpayCreateRequest;
import com.quyen.bus_ticket_be.dto.response.PaymentResponse;
import com.quyen.bus_ticket_be.dto.response.VnpayCreateResponse;
import com.quyen.bus_ticket_be.entity.PaymentMethod;
import com.quyen.bus_ticket_be.entity.PaymentProvider;
import com.quyen.bus_ticket_be.entity.PaymentStatus;
import com.quyen.bus_ticket_be.service.PaymentService;
import jakarta.validation.Valid;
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
@RequestMapping("/api/v1/payments")
@RequiredArgsConstructor
public class PaymentController {

    private final PaymentService paymentService;

    @PostMapping("/counter-confirm")
    @PreAuthorize("hasAnyAuthority('ADMIN', 'STAFF')")
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<PaymentResponse> confirmCounterPayment(@Valid @RequestBody CounterPaymentRequest request) {
        PaymentResponse response = paymentService.confirmCounterPayment(request);
        return ApiResponse.<PaymentResponse>builder()
                .status("success")
                .message("Xác nhận thanh toán tại quầy thành công")
                .data(response)
                .build();
    }

    @PostMapping("/vnpay/create")
    @PreAuthorize("hasAnyAuthority('ADMIN', 'STAFF')")
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<VnpayCreateResponse> createVnpayPayment(@Valid @RequestBody VnpayCreateRequest request) {
        VnpayCreateResponse response = paymentService.createVnpayPayment(request);
        return ApiResponse.<VnpayCreateResponse>builder()
                .status("success")
                .message("Khởi tạo thanh toán VNPay thành công")
                .data(response)
                .build();
    }

    @GetMapping
    @PreAuthorize("hasAnyAuthority('ADMIN', 'STAFF')")
    public ApiResponse<Page<PaymentResponse>> getPayments(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) UUID bookingId,
            @RequestParam(required = false) PaymentMethod method,
            @RequestParam(required = false) PaymentProvider provider,
            @RequestParam(required = false) PaymentStatus status,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime createdDateFrom,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime createdDateTo
    ) {
        Page<PaymentResponse> payments = paymentService.getPayments(
                page, size, keyword, bookingId, method, provider, status, createdDateFrom, createdDateTo);
        return ApiResponse.<Page<PaymentResponse>>builder()
                .status("success")
                .message("Lấy danh sách lịch sử thanh toán thành công")
                .data(payments)
                .build();
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyAuthority('ADMIN', 'STAFF')")
    public ApiResponse<PaymentResponse> getPaymentById(@PathVariable UUID id) {
        PaymentResponse response = paymentService.getPaymentById(id);
        return ApiResponse.<PaymentResponse>builder()
                .status("success")
                .message("Lấy chi tiết giao dịch thanh toán thành công")
                .data(response)
                .build();
    }

    @GetMapping("/booking/{bookingId}")
    @PreAuthorize("hasAnyAuthority('ADMIN', 'STAFF')")
    public ApiResponse<List<PaymentResponse>> getPaymentsByBooking(@PathVariable UUID bookingId) {
        List<PaymentResponse> responses = paymentService.getPaymentsByBooking(bookingId);
        return ApiResponse.<List<PaymentResponse>>builder()
                .status("success")
                .message("Lấy lịch sử thanh toán của booking thành công")
                .data(responses)
                .build();
    }
}
