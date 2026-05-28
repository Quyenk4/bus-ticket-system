package com.quyen.bus_ticket_be.service;

import com.quyen.bus_ticket_be.dto.request.CounterPaymentRequest;
import com.quyen.bus_ticket_be.dto.request.VnpayCreateRequest;
import com.quyen.bus_ticket_be.dto.response.PaymentResponse;
import com.quyen.bus_ticket_be.dto.response.VnpayCreateResponse;
import com.quyen.bus_ticket_be.entity.PaymentMethod;
import com.quyen.bus_ticket_be.entity.PaymentProvider;
import com.quyen.bus_ticket_be.entity.PaymentStatus;
import org.springframework.data.domain.Page;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.UUID;

public interface PaymentService {

    Page<PaymentResponse> getPayments(int page, int size, String keyword, UUID bookingId,
                                      PaymentMethod method, PaymentProvider provider, PaymentStatus status,
                                      LocalDateTime createdDateFrom, LocalDateTime createdDateTo);

    PaymentResponse getPaymentById(UUID id);

    List<PaymentResponse> getPaymentsByBooking(UUID bookingId);

    PaymentResponse confirmCounterPayment(CounterPaymentRequest request);

    VnpayCreateResponse createVnpayPayment(VnpayCreateRequest request);

    PaymentResponse processVnpayReturn(Map<String, String> vnpayParams);
}
