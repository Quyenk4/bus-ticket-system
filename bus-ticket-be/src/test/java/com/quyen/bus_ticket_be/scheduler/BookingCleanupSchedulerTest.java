package com.quyen.bus_ticket_be.scheduler;

import com.quyen.bus_ticket_be.entity.Booking;
import com.quyen.bus_ticket_be.entity.BookingSeat;
import com.quyen.bus_ticket_be.entity.BookingStatus;
import com.quyen.bus_ticket_be.entity.TripSeat;
import com.quyen.bus_ticket_be.entity.TripSeatStatus;
import com.quyen.bus_ticket_be.repository.BookingRepository;
import com.quyen.bus_ticket_be.repository.BookingSeatRepository;
import com.quyen.bus_ticket_be.repository.TripSeatRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.Collections;
import java.util.List;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
public class BookingCleanupSchedulerTest {

    @Mock
    private BookingRepository bookingRepository;

    @Mock
    private BookingSeatRepository bookingSeatRepository;

    @Mock
    private TripSeatRepository tripSeatRepository;

    @InjectMocks
    private BookingCleanupScheduler bookingCleanupScheduler;

    private Booking expiredPendingBooking;
    private Booking paidBooking;
    private BookingSeat bookingSeat;
    private TripSeat tripSeat;

    @BeforeEach
    void setUp() {
        // Setup TripSeat
        tripSeat = new TripSeat();
        tripSeat.setId(UUID.randomUUID());
        tripSeat.setSeatNumber("A01");
        tripSeat.setStatus(TripSeatStatus.HOLDING);

        // Setup BookingSeat
        bookingSeat = new BookingSeat();
        bookingSeat.setId(UUID.randomUUID());
        bookingSeat.setSeatNumber("A01");
        bookingSeat.setTripSeat(tripSeat);

        // Setup Expired Pending Booking
        expiredPendingBooking = new Booking();
        expiredPendingBooking.setId(UUID.randomUUID());
        expiredPendingBooking.setCode("BOOK-EXPIRED");
        expiredPendingBooking.setStatus(BookingStatus.PENDING_PAYMENT);
        expiredPendingBooking.setTotalAmount(BigDecimal.valueOf(100000));
        expiredPendingBooking.setExpiresAt(LocalDateTime.now().minusMinutes(5));

        // Setup Paid Booking
        paidBooking = new Booking();
        paidBooking.setId(UUID.randomUUID());
        paidBooking.setCode("BOOK-PAID");
        paidBooking.setStatus(BookingStatus.PAID);
        paidBooking.setTotalAmount(BigDecimal.valueOf(100000));
        paidBooking.setExpiresAt(LocalDateTime.now().minusMinutes(5));
    }

    @Test
    void cleanupExpiredBookings_ExpiredPendingBooking_ReleasesSeats() {
        // Arrange
        when(bookingRepository.findExpiredBookings(any(LocalDateTime.class)))
                .thenReturn(List.of(expiredPendingBooking));
        when(bookingSeatRepository.findByBookingId(expiredPendingBooking.getId()))
                .thenReturn(List.of(bookingSeat));

        // Act
        bookingCleanupScheduler.cleanupExpiredBookings();

        // Assert
        assertEquals(BookingStatus.EXPIRED, expiredPendingBooking.getStatus());
        assertEquals(TripSeatStatus.AVAILABLE, tripSeat.getStatus());
        verify(tripSeatRepository, times(1)).save(tripSeat);
        verify(bookingRepository, times(1)).save(expiredPendingBooking);
    }

    @Test
    void cleanupExpiredBookings_PaidBooking_IsIgnored() {
        // Arrange
        when(bookingRepository.findExpiredBookings(any(LocalDateTime.class)))
                .thenReturn(List.of(paidBooking));

        // Act
        bookingCleanupScheduler.cleanupExpiredBookings();

        // Assert
        assertEquals(BookingStatus.PAID, paidBooking.getStatus());
        verify(tripSeatRepository, never()).save(any(TripSeat.class));
        verify(bookingRepository, never()).save(paidBooking);
    }

    @Test
    void cleanupExpiredBookings_NoExpiredBookings_DoesNothing() {
        // Arrange
        when(bookingRepository.findExpiredBookings(any(LocalDateTime.class)))
                .thenReturn(Collections.emptyList());

        // Act
        bookingCleanupScheduler.cleanupExpiredBookings();

        // Assert
        verify(bookingSeatRepository, never()).findByBookingId(any(UUID.class));
        verify(tripSeatRepository, never()).save(any(TripSeat.class));
        verify(bookingRepository, never()).save(any(Booking.class));
    }
}
