package com.quyen.bus_ticket_be.service;

import com.quyen.bus_ticket_be.dto.request.CustomerBookingRequest;
import com.quyen.bus_ticket_be.dto.request.CustomerVnpayCreateRequest;
import com.quyen.bus_ticket_be.dto.response.CustomerBookingResponse;
import com.quyen.bus_ticket_be.dto.response.CustomerTripSeatResponse;
import com.quyen.bus_ticket_be.dto.response.VnpayCreateResponse;

import com.quyen.bus_ticket_be.dto.response.CustomerTripSeatsDetailsResponse;

import java.util.List;
import java.util.UUID;

public interface CustomerBookingService {
    CustomerTripSeatsDetailsResponse getTripSeats(UUID tripId);

    CustomerBookingResponse createBooking(CustomerBookingRequest request, String currentUserEmail);

    VnpayCreateResponse createVnpayPayment(CustomerVnpayCreateRequest request, String currentUserEmail);
}
