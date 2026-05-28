package com.quyen.bus_ticket_be.controller;

import com.quyen.bus_ticket_be.dto.ApiResponse;
import com.quyen.bus_ticket_be.dto.request.CustomerBookingRequest;
import com.quyen.bus_ticket_be.dto.request.CustomerVnpayCreateRequest;
import com.quyen.bus_ticket_be.dto.response.CustomerBookingResponse;
import com.quyen.bus_ticket_be.dto.response.CustomerTripSeatResponse;
import com.quyen.bus_ticket_be.dto.response.VnpayCreateResponse;
import com.quyen.bus_ticket_be.service.CustomerBookingService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

import com.quyen.bus_ticket_be.dto.response.CustomerTripSeatsDetailsResponse;

@RestController
@RequestMapping("/api/v1/customer")
@RequiredArgsConstructor
@PreAuthorize("hasAuthority('CUSTOMER')")
public class CustomerBookingController {

    private final CustomerBookingService customerBookingService;

    @GetMapping("/trips/{tripId}/seats")
    public ApiResponse<CustomerTripSeatsDetailsResponse> getTripSeats(@PathVariable UUID tripId) {
        return ApiResponse.success(customerBookingService.getTripSeats(tripId), "Lay danh sach ghe thanh cong");
    }

    @PostMapping("/bookings")
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<CustomerBookingResponse> createBooking(
            @Valid @RequestBody CustomerBookingRequest request,
            Authentication authentication) {
        return ApiResponse.success(
                customerBookingService.createBooking(request, authentication.getName()),
                "Tao booking online thanh cong");
    }

    @PostMapping("/payments/vnpay/create")
    public ApiResponse<VnpayCreateResponse> createVnpayPayment(
            @Valid @RequestBody CustomerVnpayCreateRequest request,
            Authentication authentication) {
        return ApiResponse.success(
                customerBookingService.createVnpayPayment(request, authentication.getName()),
                "Tao thanh toan VNPay thanh cong");
    }
}
