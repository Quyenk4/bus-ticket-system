package com.quyen.bus_ticket_be.service;

import com.quyen.bus_ticket_be.config.VnpayConfig;
import com.quyen.bus_ticket_be.dto.request.VnpayCreateRequest;
import com.quyen.bus_ticket_be.dto.response.PaymentResponse;
import com.quyen.bus_ticket_be.dto.response.VnpayCreateResponse;
import com.quyen.bus_ticket_be.entity.*;
import com.quyen.bus_ticket_be.repository.BookingRepository;
import com.quyen.bus_ticket_be.repository.BookingSeatRepository;
import com.quyen.bus_ticket_be.repository.PaymentRepository;
import com.quyen.bus_ticket_be.repository.TripSeatRepository;
import com.quyen.bus_ticket_be.service.impl.PaymentServiceImpl;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.time.LocalDateTime;
import java.util.*;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
public class PaymentServiceTest {

    @Mock
    private PaymentRepository paymentRepository;
    @Mock
    private BookingRepository bookingRepository;
    @Mock
    private BookingSeatRepository bookingSeatRepository;
    @Mock
    private TripSeatRepository tripSeatRepository;
    @Mock
    private TicketService ticketService;
    @Mock
    private VnpayConfig vnpayConfig;

    @InjectMocks
    private PaymentServiceImpl paymentService;

    private Booking booking;
    private Payment payment;
    private final String HASH_SECRET = "secret";

    @BeforeEach
    void setUp() {
        booking = new Booking();
        booking.setId(UUID.randomUUID());
        booking.setCode("BOOK-123");
        booking.setTotalAmount(new BigDecimal("100000"));
        booking.setStatus(BookingStatus.PENDING_PAYMENT);

        payment = new Payment();
        payment.setId(UUID.randomUUID());
        payment.setCode("PAY-123");
        payment.setBooking(booking);
        payment.setAmount(booking.getTotalAmount());
        payment.setStatus(PaymentStatus.PENDING);
    }

    @Test
    void testCreateVnpayPayment() {
        when(bookingRepository.findById(booking.getId())).thenReturn(Optional.of(booking));
        when(paymentRepository.save(any(Payment.class))).thenReturn(payment);
        when(vnpayConfig.getTmnCode()).thenReturn("TMN");
        when(vnpayConfig.getReturnUrl()).thenReturn("http://return");
        when(vnpayConfig.getPayUrl()).thenReturn("http://pay");
        when(vnpayConfig.getHashSecret()).thenReturn(HASH_SECRET);

        VnpayCreateRequest req = new VnpayCreateRequest();
        req.setBookingId(booking.getId());

        VnpayCreateResponse res = paymentService.createVnpayPayment(req);

        assertNotNull(res.getPaymentUrl());
        assertTrue(res.getPaymentUrl().contains("vnp_SecureHash="));
    }

    @Test
    void testProcessVnpayReturn_Success() throws Exception {
        Map<String, String> params = new HashMap<>();
        params.put("vnp_TxnRef", "PAY-123");
        params.put("vnp_ResponseCode", "00");
        params.put("vnp_Amount", "10000000");
        
        // Generate valid hash
        String hashData = "vnp_Amount=10000000&vnp_ResponseCode=00&vnp_TxnRef=PAY-123";
        String secureHash = VnpayConfig.hmacSHA512(HASH_SECRET, hashData);
        params.put("vnp_SecureHash", secureHash);

        when(vnpayConfig.getHashSecret()).thenReturn(HASH_SECRET);
        when(paymentRepository.findByCode("PAY-123")).thenReturn(Optional.of(payment));

        PaymentResponse res = paymentService.processVnpayReturn(params);

        assertEquals(PaymentStatus.SUCCESS, res.getStatus());
        verify(paymentRepository, times(1)).save(payment);
        verify(bookingRepository, times(1)).save(booking);
        verify(ticketService, times(1)).generateTicketsForBooking(booking.getId());
        assertEquals(BookingStatus.PAID.name(), res.getBookingStatus());
    }
    
    @Test
    void testProcessVnpayReturn_Idempotency() {
        payment.setStatus(PaymentStatus.SUCCESS);
        
        Map<String, String> params = new HashMap<>();
        params.put("vnp_TxnRef", "PAY-123");
        params.put("vnp_ResponseCode", "00");
        
        String hashData = "vnp_ResponseCode=00&vnp_TxnRef=PAY-123";
        String secureHash = VnpayConfig.hmacSHA512(HASH_SECRET, hashData);
        params.put("vnp_SecureHash", secureHash);

        when(vnpayConfig.getHashSecret()).thenReturn(HASH_SECRET);
        when(paymentRepository.findByCode("PAY-123")).thenReturn(Optional.of(payment));

        PaymentResponse res = paymentService.processVnpayReturn(params);

        assertEquals(PaymentStatus.SUCCESS, res.getStatus());
        verify(paymentRepository, never()).save(any()); // Should not save again
    }
    
    @Test
    void testProcessVnpayReturn_FailedTransaction() {
        Map<String, String> params = new HashMap<>();
        params.put("vnp_TxnRef", "PAY-123");
        params.put("vnp_ResponseCode", "24"); // User cancelled
        
        String hashData = "vnp_ResponseCode=24&vnp_TxnRef=PAY-123";
        String secureHash = VnpayConfig.hmacSHA512(HASH_SECRET, hashData);
        params.put("vnp_SecureHash", secureHash);

        when(vnpayConfig.getHashSecret()).thenReturn(HASH_SECRET);
        when(paymentRepository.findByCode("PAY-123")).thenReturn(Optional.of(payment));

        PaymentResponse res = paymentService.processVnpayReturn(params);

        assertEquals(PaymentStatus.FAILED, res.getStatus());
        verify(paymentRepository, times(1)).save(payment);
        verify(bookingRepository, never()).save(any()); // Booking remains PENDING_PAYMENT
    }
}
