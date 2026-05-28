package com.quyen.bus_ticket_be.service;

import com.quyen.bus_ticket_be.dto.response.CheckInPreviewResponse;
import com.quyen.bus_ticket_be.dto.response.CheckInResponse;
import com.quyen.bus_ticket_be.dto.response.TicketCheckInLogResponse;
import com.quyen.bus_ticket_be.entity.*;
import com.quyen.bus_ticket_be.exception.AppException;
import com.quyen.bus_ticket_be.exception.ErrorCode;
import com.quyen.bus_ticket_be.repository.TicketCheckInLogRepository;
import com.quyen.bus_ticket_be.repository.TicketRepository;
import com.quyen.bus_ticket_be.repository.UserRepository;
import com.quyen.bus_ticket_be.service.impl.CheckInServiceImpl;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.data.domain.*;
import org.springframework.data.jpa.domain.Specification;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.*;
import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
public class CheckInServiceTest {

    @Mock
    private TicketRepository ticketRepository;

    @Mock
    private TicketCheckInLogRepository ticketCheckInLogRepository;

    @Mock
    private UserRepository userRepository;

    @InjectMocks
    private CheckInServiceImpl checkInService;

    private Ticket ticket;
    private Booking booking;
    private Trip trip;
    private String qrPayload;

    @BeforeEach
    void setUp() {
        trip = new Trip();
        trip.setId(UUID.randomUUID());
        trip.setCode("T-DNHUE-S29B-006");
        trip.setStatus(TripStatus.BOARDING);
        trip.setDepartureTime(LocalDateTime.now().plusHours(1));

        booking = new Booking();
        booking.setId(UUID.randomUUID());
        booking.setCode("BOOK-20260522-0006");

        ticket = new Ticket();
        ticket.setId(UUID.randomUUID());
        ticket.setCode("TICKET-20260522-0005");
        ticket.setQrCode("TICKET:TICKET-20260522-0005:BOOK-20260522-0006:T-DNHUE-S29B-006:A04");
        ticket.setBooking(booking);
        ticket.setTrip(trip);
        ticket.setSeatNumber("A04");
        ticket.setPassengerName("Nguyen Van A");
        ticket.setPassengerPhone("0987654321");
        ticket.setPrice(BigDecimal.valueOf(150000));
        ticket.setStatus(TicketStatus.ISSUED);
        ticket.setIssuedAt(LocalDateTime.now());

        qrPayload = ticket.getQrCode();
    }

    @Test
    void previewByQrPayload_Success() {
        when(ticketRepository.findByCode("TICKET-20260522-0005")).thenReturn(Optional.of(ticket));

        CheckInPreviewResponse response = checkInService.previewByQrPayload(qrPayload);

        assertNotNull(response);
        assertEquals(ticket.getId(), response.getTicketId());
        assertEquals("TICKET-20260522-0005", response.getTicketCode());
        assertEquals("BOOK-20260522-0006", response.getBookingCode());
        assertEquals("T-DNHUE-S29B-006", response.getTripCode());
        assertEquals("Nguyen Van A", response.getPassengerName());
        assertEquals(TicketStatus.ISSUED, response.getStatus());
    }

    @Test
    void previewByQrPayload_InvalidQr() {
        AppException exception = assertThrows(AppException.class, () -> 
            checkInService.previewByQrPayload("INVALID_PAYLOAD_FORMAT")
        );
        assertEquals(ErrorCode.INVALID_QR_PAYLOAD, exception.getErrorCode());
    }

    @Test
    void confirmByQrPayload_Success() {
        when(ticketRepository.findByCodeForUpdate("TICKET-20260522-0005")).thenReturn(Optional.of(ticket));
        when(ticketRepository.save(any(Ticket.class))).thenAnswer(invocation -> invocation.getArgument(0));

        CheckInResponse response = checkInService.confirmByQrPayload(qrPayload);

        assertNotNull(response);
        assertEquals(TicketStatus.CHECKED_IN, response.getStatus());
        assertEquals(CheckInResult.SUCCESS, response.getResult());
        verify(ticketCheckInLogRepository, times(1)).save(any(TicketCheckInLog.class));
    }

    @Test
    void confirmByQrPayload_AlreadyCheckedIn() {
        ticket.setStatus(TicketStatus.CHECKED_IN);
        when(ticketRepository.findByCodeForUpdate("TICKET-20260522-0005")).thenReturn(Optional.of(ticket));

        AppException exception = assertThrows(AppException.class, () -> 
            checkInService.confirmByQrPayload(qrPayload)
        );
        assertEquals(ErrorCode.CHECK_IN_ALREADY_DONE, exception.getErrorCode());
        verify(ticketCheckInLogRepository, times(1)).save(any(TicketCheckInLog.class));
    }

    @Test
    void confirmByQrPayload_CancelledTicket() {
        ticket.setStatus(TicketStatus.CANCELLED);
        when(ticketRepository.findByCodeForUpdate("TICKET-20260522-0005")).thenReturn(Optional.of(ticket));

        AppException exception = assertThrows(AppException.class, () -> 
            checkInService.confirmByQrPayload(qrPayload)
        );
        assertEquals(ErrorCode.CHECK_IN_TICKET_CANCELLED, exception.getErrorCode());
        verify(ticketCheckInLogRepository, times(1)).save(any(TicketCheckInLog.class));
    }

    @Test
    void confirmByQrPayload_TripNotBoarding() {
        trip.setStatus(TripStatus.SCHEDULED);
        when(ticketRepository.findByCodeForUpdate("TICKET-20260522-0005")).thenReturn(Optional.of(ticket));

        AppException exception = assertThrows(AppException.class, () -> 
            checkInService.confirmByQrPayload(qrPayload)
        );
        assertEquals(ErrorCode.CHECK_IN_TRIP_NOT_ALLOWED, exception.getErrorCode());
        verify(ticketCheckInLogRepository, times(1)).save(any(TicketCheckInLog.class));
    }

    @Test
    void confirmByTicketCode_Success() {
        when(ticketRepository.findByCodeForUpdate("TICKET-20260522-0005")).thenReturn(Optional.of(ticket));
        when(ticketRepository.save(any(Ticket.class))).thenAnswer(invocation -> invocation.getArgument(0));

        CheckInResponse response = checkInService.confirmByTicketCode("TICKET-20260522-0005");

        assertNotNull(response);
        assertEquals(TicketStatus.CHECKED_IN, response.getStatus());
        assertEquals(CheckInResult.SUCCESS, response.getResult());
        verify(ticketCheckInLogRepository, times(1)).save(any(TicketCheckInLog.class));
    }

    @Test
    void getLogs_Success() {
        TicketCheckInLog logEntry = TicketCheckInLog.builder()
                .id(UUID.randomUUID())
                .ticket(ticket)
                .ticketCode(ticket.getCode())
                .tripCode(trip.getCode())
                .seatNumber("A04")
                .result(CheckInResult.SUCCESS)
                .message("Soát vé qua mã QR thành công")
                .checkedInAt(LocalDateTime.now())
                .createdAt(LocalDateTime.now())
                .build();

        Page<TicketCheckInLog> logPage = new PageImpl<>(List.of(logEntry));
        when(ticketCheckInLogRepository.findAll(any(Specification.class), any(Pageable.class))).thenReturn(logPage);

        Page<TicketCheckInLogResponse> result = checkInService.getLogs(0, 10, null, null, null, null, null);

        assertNotNull(result);
        assertEquals(1, result.getTotalElements());
        TicketCheckInLogResponse response = result.getContent().get(0);
        assertEquals("TICKET-20260522-0005", response.getTicketCode());
        assertEquals("A04", response.getSeatNumber());
        assertEquals(CheckInResult.SUCCESS, response.getResult());
    }
}
