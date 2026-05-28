package com.quyen.bus_ticket_be.service;

import com.quyen.bus_ticket_be.entity.*;
import com.quyen.bus_ticket_be.exception.AppException;
import com.quyen.bus_ticket_be.exception.ErrorCode;
import com.quyen.bus_ticket_be.repository.PaymentRepository;
import com.quyen.bus_ticket_be.repository.TicketRepository;
import com.quyen.bus_ticket_be.repository.UserRepository;
import com.quyen.bus_ticket_be.service.impl.CustomerTicketServiceImpl;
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
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
public class CustomerTicketServiceTest {

    @Mock
    private TicketRepository ticketRepository;

    @Mock
    private UserRepository userRepository;

    @Mock
    private PaymentRepository paymentRepository;

    @InjectMocks
    private CustomerTicketServiceImpl customerTicketService;

    private User user;
    private Booking booking;
    private Ticket ticket;
    private Trip trip;
    private TripSeat tripSeat;
    private Payment payment;

    @BeforeEach
    void setUp() {
        UUID userId = UUID.randomUUID();
        user = User.builder()
                .id(userId)
                .email("customer@test.com")
                .fullName("Customer User")
                .build();

        trip = new Trip();
        trip.setId(UUID.randomUUID());
        trip.setCode("TRIP-123");
        trip.setDepartureTime(LocalDateTime.now().plusHours(3)); // 3 hours in future (cancellable)

        booking = new Booking();
        booking.setId(UUID.randomUUID());
        booking.setCode("BOOK-123");
        booking.setCustomerId(userId);
        booking.setStatus(BookingStatus.PAID);
        booking.setTrip(trip);

        tripSeat = new TripSeat();
        tripSeat.setId(UUID.randomUUID());
        tripSeat.setSeatNumber("A01");
        tripSeat.setStatus(TripSeatStatus.BOOKED);

        ticket = Ticket.builder()
                .id(UUID.randomUUID())
                .code("TKT-123")
                .status(TicketStatus.ISSUED)
                .booking(booking)
                .trip(trip)
                .tripSeat(tripSeat)
                .build();

        payment = Payment.builder()
                .id(UUID.randomUUID())
                .booking(booking)
                .status(PaymentStatus.SUCCESS)
                .amount(BigDecimal.valueOf(150000))
                .build();
    }

    @Test
    void cancelTicket_Success() {
        when(userRepository.findByEmail(anyString())).thenReturn(Optional.of(user));
        when(ticketRepository.findById(ticket.getId())).thenReturn(Optional.of(ticket));
        when(ticketRepository.findByBookingId(booking.getId())).thenReturn(List.of(ticket));
        when(paymentRepository.findByBookingId(booking.getId())).thenReturn(List.of(payment));

        customerTicketService.cancelTicket(ticket.getId(), user.getEmail());

        assertEquals(TicketStatus.CANCELLED, ticket.getStatus());
        assertEquals(TripSeatStatus.AVAILABLE, tripSeat.getStatus());
        assertEquals(BookingStatus.CANCELLED, booking.getStatus());
        assertEquals("PENDING_MANUAL_REFUND", payment.getNote());
        assertNotNull(ticket.getCancelledAt());

        verify(ticketRepository, times(1)).save(ticket);
    }

    @Test
    void cancelTicket_PartialBooking_Success() {
        Ticket otherTicket = Ticket.builder()
                .id(UUID.randomUUID())
                .status(TicketStatus.ISSUED)
                .booking(booking)
                .build();

        when(userRepository.findByEmail(anyString())).thenReturn(Optional.of(user));
        when(ticketRepository.findById(ticket.getId())).thenReturn(Optional.of(ticket));
        when(ticketRepository.findByBookingId(booking.getId())).thenReturn(List.of(ticket, otherTicket));
        when(paymentRepository.findByBookingId(booking.getId())).thenReturn(List.of(payment));

        customerTicketService.cancelTicket(ticket.getId(), user.getEmail());

        assertEquals(TicketStatus.CANCELLED, ticket.getStatus());
        assertEquals(TripSeatStatus.AVAILABLE, tripSeat.getStatus());
        // Booking should be PARTIALLY_CANCELLED since otherTicket is still ISSUED
        assertEquals(BookingStatus.PARTIALLY_CANCELLED, booking.getStatus());
        assertEquals("PENDING_MANUAL_REFUND", payment.getNote());

        verify(ticketRepository, times(1)).save(ticket);
    }

    @Test
    void cancelTicket_Unauthorized_ThrowsException() {
        User otherUser = User.builder()
                .id(UUID.randomUUID())
                .email("other@test.com")
                .build();

        when(userRepository.findByEmail(anyString())).thenReturn(Optional.of(otherUser));
        when(ticketRepository.findById(ticket.getId())).thenReturn(Optional.of(ticket));

        AppException exception = assertThrows(AppException.class, () ->
                customerTicketService.cancelTicket(ticket.getId(), otherUser.getEmail())
        );

        assertEquals(ErrorCode.UNAUTHORIZED, exception.getErrorCode());
        assertEquals("Bạn không có quyền hủy vé xe này.", exception.getMessage());
    }

    @Test
    void cancelTicket_AlreadyCancelled_ThrowsException() {
        ticket.setStatus(TicketStatus.CANCELLED);

        when(userRepository.findByEmail(anyString())).thenReturn(Optional.of(user));
        when(ticketRepository.findById(ticket.getId())).thenReturn(Optional.of(ticket));

        AppException exception = assertThrows(AppException.class, () ->
                customerTicketService.cancelTicket(ticket.getId(), user.getEmail())
        );

        assertEquals(ErrorCode.TICKET_CANNOT_CANCEL, exception.getErrorCode());
        assertEquals("Vé đã bị hủy trước đó.", exception.getMessage());
    }

    @Test
    void cancelTicket_AlreadyCheckedIn_ThrowsException() {
        ticket.setStatus(TicketStatus.CHECKED_IN);

        when(userRepository.findByEmail(anyString())).thenReturn(Optional.of(user));
        when(ticketRepository.findById(ticket.getId())).thenReturn(Optional.of(ticket));

        AppException exception = assertThrows(AppException.class, () ->
                customerTicketService.cancelTicket(ticket.getId(), user.getEmail())
        );

        assertEquals(ErrorCode.TICKET_CANNOT_CANCEL, exception.getErrorCode());
        assertEquals("Vé đã được soát/check-in lên xe, không thể hủy.", exception.getMessage());
    }

    @Test
    void cancelTicket_TooCloseToDeparture_ThrowsException() {
        trip.setDepartureTime(LocalDateTime.now().plusMinutes(119)); // Less than 2 hours!

        when(userRepository.findByEmail(anyString())).thenReturn(Optional.of(user));
        when(ticketRepository.findById(ticket.getId())).thenReturn(Optional.of(ticket));

        AppException exception = assertThrows(AppException.class, () ->
                customerTicketService.cancelTicket(ticket.getId(), user.getEmail())
        );

        assertEquals(ErrorCode.TICKET_CANNOT_CANCEL, exception.getErrorCode());
        assertEquals("Hủy vé thất bại. Hạn hủy vé trễ nhất phải trước giờ khởi hành 2 tiếng.", exception.getMessage());
    }

    @Test
    void cancelTicket_BookingNotPaid_ThrowsException() {
        booking.setStatus(BookingStatus.PENDING_PAYMENT);

        when(userRepository.findByEmail(anyString())).thenReturn(Optional.of(user));
        when(ticketRepository.findById(ticket.getId())).thenReturn(Optional.of(ticket));

        AppException exception = assertThrows(AppException.class, () ->
                customerTicketService.cancelTicket(ticket.getId(), user.getEmail())
        );

        assertEquals(ErrorCode.TICKET_CANNOT_CANCEL, exception.getErrorCode());
        assertEquals("Chỉ có thể hủy vé đã thanh toán thành công.", exception.getMessage());
    }
}
