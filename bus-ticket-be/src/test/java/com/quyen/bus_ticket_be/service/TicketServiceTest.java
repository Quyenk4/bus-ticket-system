package com.quyen.bus_ticket_be.service;

import com.quyen.bus_ticket_be.dto.response.GenerateTicketsResponse;
import com.quyen.bus_ticket_be.dto.response.TicketResponse;
import com.quyen.bus_ticket_be.entity.*;
import com.quyen.bus_ticket_be.exception.AppException;
import com.quyen.bus_ticket_be.exception.ErrorCode;
import com.quyen.bus_ticket_be.repository.BookingRepository;
import com.quyen.bus_ticket_be.repository.BookingSeatRepository;
import com.quyen.bus_ticket_be.repository.TicketRepository;
import com.quyen.bus_ticket_be.repository.TripSeatRepository;
import com.quyen.bus_ticket_be.service.impl.TicketServiceImpl;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.*;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
public class TicketServiceTest {

    @Mock
    private TicketRepository ticketRepository;

    @Mock
    private BookingRepository bookingRepository;

    @Mock
    private BookingSeatRepository bookingSeatRepository;

    @Mock
    private TripSeatRepository tripSeatRepository;

    @InjectMocks
    private TicketServiceImpl ticketService;

    private UUID bookingId;
    private Booking booking;
    private BookingSeat bookingSeat;
    private Trip trip;
    private TripSeat tripSeat;

    @BeforeEach
    void setUp() {
        bookingId = UUID.randomUUID();
        
        trip = new Trip();
        trip.setId(UUID.randomUUID());
        trip.setCode("TRIP-001");
        trip.setStatus(TripStatus.SCHEDULED);
        trip.setDepartureTime(LocalDateTime.now().plusHours(3)); // Default: 3 hours in the future
        
        tripSeat = new TripSeat();
        tripSeat.setId(UUID.randomUUID());
        tripSeat.setSeatNumber("A01");
        
        bookingSeat = new BookingSeat();
        bookingSeat.setId(UUID.randomUUID());
        bookingSeat.setSeatNumber("A01");
        bookingSeat.setPrice(BigDecimal.valueOf(150000));
        bookingSeat.setTripSeat(tripSeat);

        booking = new Booking();
        booking.setId(bookingId);
        booking.setCode("BOOK-2026-0001");
        booking.setStatus(BookingStatus.PAID);
        booking.setCustomerName("Nguyen Van A");
        booking.setCustomerPhone("0987654321");
        booking.setTrip(trip);
        booking.setTotalAmount(BigDecimal.valueOf(150000));
    }

    @Test
    void generateTickets_Success() {
        when(bookingRepository.findById(bookingId)).thenReturn(Optional.of(booking));
        when(bookingSeatRepository.findByBookingId(bookingId)).thenReturn(List.of(bookingSeat));
        when(ticketRepository.countByCreatedAtBetween(any(), any())).thenReturn(0L);
        when(ticketRepository.existsByCode(anyString())).thenReturn(false);
        when(ticketRepository.save(any(Ticket.class))).thenAnswer(invocation -> invocation.getArgument(0));

        GenerateTicketsResponse response = ticketService.generateTicketsForBooking(bookingId);

        assertNotNull(response);
        assertEquals(bookingId, response.getBookingId());
        assertEquals(1, response.getGeneratedCount());
        assertEquals(1, response.getTickets().size());
        
        TicketResponse ticket = response.getTickets().get(0);
        assertEquals("A01", ticket.getSeatNumber());
        assertEquals("Nguyen Van A", ticket.getPassengerName());
        assertEquals("Đã phát hành", ticket.getStatusLabel());
        assertTrue(ticket.getQrCode().startsWith("TICKET:TICKET-"));
    }

    @Test
    void generateTickets_BookingPendingPayment_ThrowsException() {
        booking.setStatus(BookingStatus.PENDING_PAYMENT);
        when(bookingRepository.findById(bookingId)).thenReturn(Optional.of(booking));

        AppException exception = assertThrows(AppException.class, () -> 
                ticketService.generateTicketsForBooking(bookingId)
        );

        assertEquals(ErrorCode.TICKET_GENERATION_NOT_ALLOWED, exception.getErrorCode());
        verify(ticketRepository, never()).save(any(Ticket.class));
    }

    @Test
    void generateTickets_BookingCancelled_ThrowsException() {
        booking.setStatus(BookingStatus.CANCELLED);
        when(bookingRepository.findById(bookingId)).thenReturn(Optional.of(booking));

        AppException exception = assertThrows(AppException.class, () -> 
                ticketService.generateTicketsForBooking(bookingId)
        );

        assertEquals(ErrorCode.TICKET_GENERATION_NOT_ALLOWED, exception.getErrorCode());
        verify(ticketRepository, never()).save(any(Ticket.class));
    }

    @Test
    void generateTickets_BookingExpired_ThrowsException() {
        booking.setStatus(BookingStatus.EXPIRED);
        when(bookingRepository.findById(bookingId)).thenReturn(Optional.of(booking));

        AppException exception = assertThrows(AppException.class, () -> 
                ticketService.generateTicketsForBooking(bookingId)
        );

        assertEquals(ErrorCode.TICKET_GENERATION_NOT_ALLOWED, exception.getErrorCode());
        verify(ticketRepository, never()).save(any(Ticket.class));
    }

    @Test
    void generateTickets_RetrySafeCodeGeneration() {
        when(bookingRepository.findById(bookingId)).thenReturn(Optional.of(booking));
        when(bookingSeatRepository.findByBookingId(bookingId)).thenReturn(List.of(bookingSeat));
        when(ticketRepository.countByCreatedAtBetween(any(), any())).thenReturn(5L);
        // Exists for first generated code, then returns false for next code
        when(ticketRepository.existsByCode(anyString())).thenReturn(true, false);
        when(ticketRepository.save(any(Ticket.class))).thenAnswer(invocation -> invocation.getArgument(0));

        GenerateTicketsResponse response = ticketService.generateTicketsForBooking(bookingId);

        assertNotNull(response);
        assertEquals(1, response.getGeneratedCount());
        verify(ticketRepository, times(2)).existsByCode(anyString());
    }

    @Test
    void generateTickets_Idempotent_ReusesExistingTicket() {
        Ticket existingTicket = Ticket.builder()
                .id(UUID.randomUUID())
                .code("TICKET-20260528-0001")
                .qrCode("TICKET:TICKET-20260528-0001:BOOK-2026-0001:TRIP-001:A01")
                .booking(booking)
                .bookingSeat(bookingSeat)
                .trip(trip)
                .tripSeat(tripSeat)
                .passengerName("Nguyen Van A")
                .passengerPhone("0987654321")
                .seatNumber("A01")
                .price(BigDecimal.valueOf(150000))
                .status(TicketStatus.ISSUED)
                .issuedAt(LocalDateTime.now())
                .build();

        when(bookingRepository.findById(bookingId)).thenReturn(Optional.of(booking));
        when(bookingSeatRepository.findByBookingId(bookingId)).thenReturn(List.of(bookingSeat));
        when(ticketRepository.findByBookingSeatId(bookingSeat.getId())).thenReturn(Optional.of(existingTicket));

        GenerateTicketsResponse response = ticketService.generateTicketsForBooking(bookingId);

        assertNotNull(response);
        assertEquals(bookingId, response.getBookingId());
        assertEquals(0, response.getGeneratedCount());
        assertEquals(1, response.getTickets().size());
        
        TicketResponse ticket = response.getTickets().get(0);
        assertEquals("A01", ticket.getSeatNumber());
        assertEquals(existingTicket.getCode(), ticket.getCode());
        
        verify(ticketRepository, never()).save(any(Ticket.class));
    }

    @Test
    void checkInTicket_Success() {
        UUID ticketId = UUID.randomUUID();
        trip.setStatus(TripStatus.BOARDING);
        trip.setDepartureTime(LocalDateTime.now().plusMinutes(60)); // ensure within 120 minutes check-in window
        
        Ticket ticket = Ticket.builder()
                .id(ticketId)
                .code("TICKET-001")
                .status(TicketStatus.ISSUED)
                .trip(trip)
                .booking(booking)
                .bookingSeat(bookingSeat)
                .tripSeat(tripSeat)
                .passengerName("Nguyen Van A")
                .passengerPhone("0987654321")
                .seatNumber("A01")
                .price(BigDecimal.valueOf(150000))
                .issuedAt(LocalDateTime.now())
                .build();

        when(ticketRepository.findById(ticketId)).thenReturn(Optional.of(ticket));
        when(ticketRepository.save(any(Ticket.class))).thenAnswer(invocation -> invocation.getArgument(0));

        TicketResponse response = ticketService.checkInTicket(ticketId);

        assertNotNull(response);
        assertEquals(TicketStatus.CHECKED_IN, response.getStatus());
        assertEquals("Đã check-in", response.getStatusLabel());
        assertNotNull(response.getCheckedInAt());
    }

    @Test
    void checkInTicket_TripScheduled_ThrowsException() {
        UUID ticketId = UUID.randomUUID();
        trip.setStatus(TripStatus.SCHEDULED);
        
        Ticket ticket = Ticket.builder()
                .id(ticketId)
                .status(TicketStatus.ISSUED)
                .trip(trip)
                .build();

        when(ticketRepository.findById(ticketId)).thenReturn(Optional.of(ticket));

        AppException exception = assertThrows(AppException.class, () -> 
                ticketService.checkInTicket(ticketId)
        );

        assertEquals(ErrorCode.TICKET_CHECK_IN_NOT_ALLOWED_BY_TRIP_STATUS, exception.getErrorCode());
    }

    @Test
    void checkInTicket_TooEarly_ThrowsException() {
        UUID ticketId = UUID.randomUUID();
        trip.setStatus(TripStatus.BOARDING);
        trip.setDepartureTime(LocalDateTime.now().plusMinutes(125)); // More than 120 minutes!
        
        Ticket ticket = Ticket.builder()
                .id(ticketId)
                .status(TicketStatus.ISSUED)
                .trip(trip)
                .build();

        when(ticketRepository.findById(ticketId)).thenReturn(Optional.of(ticket));

        AppException exception = assertThrows(AppException.class, () -> 
                ticketService.checkInTicket(ticketId)
        );

        assertEquals(ErrorCode.TICKET_CHECK_IN_TOO_EARLY, exception.getErrorCode());
    }

    @Test
    void cancelTicket_Success() {
        UUID ticketId = UUID.randomUUID();
        Ticket ticket = Ticket.builder()
                .id(ticketId)
                .status(TicketStatus.ISSUED)
                .trip(trip)
                .booking(booking)
                .bookingSeat(bookingSeat)
                .tripSeat(tripSeat)
                .passengerName("Nguyen Van A")
                .passengerPhone("0987654321")
                .seatNumber("A01")
                .price(BigDecimal.valueOf(150000))
                .issuedAt(LocalDateTime.now())
                .build();

        when(ticketRepository.findById(ticketId)).thenReturn(Optional.of(ticket));
        when(ticketRepository.save(any(Ticket.class))).thenAnswer(invocation -> invocation.getArgument(0));
        when(tripSeatRepository.save(any(TripSeat.class))).thenAnswer(invocation -> invocation.getArgument(0));
        when(ticketRepository.findByBookingId(any(UUID.class))).thenReturn(List.of(ticket));
        when(bookingRepository.save(any(Booking.class))).thenAnswer(invocation -> invocation.getArgument(0));

        TicketResponse response = ticketService.cancelTicket(ticketId);

        assertNotNull(response);
        assertEquals(TicketStatus.CANCELLED, response.getStatus());
        assertEquals("Đã hủy", response.getStatusLabel());
        assertNotNull(response.getCancelledAt());
        assertEquals(TripSeatStatus.AVAILABLE, tripSeat.getStatus());
        assertEquals(BookingStatus.CANCELLED, booking.getStatus());
    }

    @Test
    void cancelTicket_AlreadyCheckedIn_ThrowsException() {
        UUID ticketId = UUID.randomUUID();
        Ticket ticket = Ticket.builder()
                .id(ticketId)
                .status(TicketStatus.CHECKED_IN)
                .build();

        when(ticketRepository.findById(ticketId)).thenReturn(Optional.of(ticket));

        AppException exception = assertThrows(AppException.class, () -> 
                ticketService.cancelTicket(ticketId)
        );

        assertEquals(ErrorCode.TICKET_CANNOT_CANCEL, exception.getErrorCode());
    }

    @Test
    void cancelTicket_TripCompleted_ThrowsException() {
        UUID ticketId = UUID.randomUUID();
        trip.setStatus(TripStatus.COMPLETED); // Trip is completed!
        Ticket ticket = Ticket.builder()
                .id(ticketId)
                .status(TicketStatus.ISSUED)
                .trip(trip)
                .build();

        when(ticketRepository.findById(ticketId)).thenReturn(Optional.of(ticket));

        AppException exception = assertThrows(AppException.class, () -> 
                ticketService.cancelTicket(ticketId)
        );

        assertEquals(ErrorCode.TICKET_CANNOT_CANCEL, exception.getErrorCode());
        verify(ticketRepository, never()).save(any(Ticket.class));
    }

    @Test
    void cancelTicket_PartialCancellation_UpdatesBookingToPartiallyCancelled() {
        UUID ticketId = UUID.randomUUID();
        Ticket ticket1 = Ticket.builder()
                .id(ticketId)
                .status(TicketStatus.ISSUED)
                .trip(trip)
                .booking(booking)
                .bookingSeat(bookingSeat)
                .tripSeat(tripSeat)
                .build();

        Ticket ticket2 = Ticket.builder()
                .id(UUID.randomUUID())
                .status(TicketStatus.ISSUED)
                .trip(trip)
                .booking(booking)
                .build();

        when(ticketRepository.findById(ticketId)).thenReturn(Optional.of(ticket1));
        when(ticketRepository.save(any(Ticket.class))).thenAnswer(invocation -> invocation.getArgument(0));
        when(tripSeatRepository.save(any(TripSeat.class))).thenAnswer(invocation -> invocation.getArgument(0));
        when(ticketRepository.findByBookingId(any(UUID.class))).thenReturn(List.of(ticket1, ticket2));
        when(bookingRepository.save(any(Booking.class))).thenAnswer(invocation -> invocation.getArgument(0));

        TicketResponse response = ticketService.cancelTicket(ticketId);

        assertNotNull(response);
        assertEquals(TicketStatus.CANCELLED, response.getStatus());
        assertEquals(TripSeatStatus.AVAILABLE, tripSeat.getStatus());
        assertEquals(BookingStatus.PARTIALLY_CANCELLED, booking.getStatus());
    }
}
