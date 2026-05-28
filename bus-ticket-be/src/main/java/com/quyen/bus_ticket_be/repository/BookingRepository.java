package com.quyen.bus_ticket_be.repository;

import com.quyen.bus_ticket_be.entity.Booking;
import com.quyen.bus_ticket_be.entity.BookingStatus;
import com.quyen.bus_ticket_be.entity.BookingType;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

public interface BookingRepository extends JpaRepository<Booking, UUID>, JpaSpecificationExecutor<Booking> {
    
    boolean existsByCode(String code);

    @Query("SELECT COUNT(b) FROM Booking b WHERE b.createdAt >= :startOfDay AND b.createdAt < :endOfDay")
    long countByCreatedAtBetween(@Param("startOfDay") LocalDateTime startOfDay, @Param("endOfDay") LocalDateTime endOfDay);

    /** Count bookings by customer UUID (for user detail page) */
    long countByCustomerId(UUID customerId);

    /** Get booking history for a specific customer UUID */
    List<Booking> findByCustomerId(UUID customerId);

    @Query("SELECT COUNT(b) FROM Booking b WHERE b.createdAt >= :start AND b.createdAt <= :end")
    long countBookingsCreatedBetween(@Param("start") LocalDateTime start, @Param("end") LocalDateTime end);

    @Query("SELECT COUNT(b) FROM Booking b WHERE b.status = 'PENDING_PAYMENT'")
    long countAllPendingPaymentBookings();

    @Query("SELECT b FROM Booking b WHERE b.status = com.quyen.bus_ticket_be.entity.BookingStatus.PENDING_PAYMENT AND b.expiresAt < :now")
    List<Booking> findExpiredBookings(@Param("now") LocalDateTime now);
}
