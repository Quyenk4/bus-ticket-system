package com.quyen.bus_ticket_be.service;

import com.quyen.bus_ticket_be.dto.request.VnpayCreateRequest;
import com.quyen.bus_ticket_be.dto.response.VnpayCreateResponse;
import com.quyen.bus_ticket_be.entity.*;
import com.quyen.bus_ticket_be.repository.BookingRepository;
import com.quyen.bus_ticket_be.repository.PaymentRepository;
import com.quyen.bus_ticket_be.service.impl.PaymentServiceImpl;
import com.quyen.bus_ticket_be.config.VnpayConfig;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.util.Optional;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
public class VnpayCreateDebugTest {

    @Mock
    private PaymentRepository paymentRepository;

    @Mock
    private BookingRepository bookingRepository;

    @Mock
    private VnpayConfig vnpayConfig;

    @InjectMocks
    private PaymentServiceImpl paymentService;

    @Test
    void debugVnpayCreate() {
        // Prepare mock data
        UUID bookingId = UUID.randomUUID();
        Booking booking = new Booking();
        booking.setId(bookingId);
        booking.setCode("BOOK-20230101-001");
        booking.setStatus(BookingStatus.PENDING_PAYMENT);
        booking.setTotalAmount(new BigDecimal("150000.00"));

        Payment payment = new Payment();
        payment.setId(UUID.randomUUID());
        payment.setCode("PAY-20230101-001");

        when(bookingRepository.findById(bookingId)).thenReturn(Optional.of(booking));
        when(paymentRepository.countByCreatedAtBetween(any(), any())).thenReturn(0L);
        when(paymentRepository.existsByCode(any())).thenReturn(false);
        when(paymentRepository.save(any())).thenReturn(payment);

        when(vnpayConfig.getTmnCode()).thenReturn("XN12MO15");
        when(vnpayConfig.getReturnUrl()).thenReturn("http://localhost:5173/return");
        when(vnpayConfig.getHashSecret()).thenReturn("FEKUHQ9PQEIJHYSHYE2LI07B5B9DPL3J");
        when(vnpayConfig.getPayUrl()).thenReturn("http://sandbox.vnpayment.vn/paymentv2/vpcpay.html");

        VnpayCreateRequest req = new VnpayCreateRequest();
        req.setBookingId(bookingId);

        VnpayCreateResponse response = paymentService.createVnpayPayment(req);
        assertNotNull(response.getPaymentUrl());
        System.out.println("URL: " + response.getPaymentUrl());
    }
}
