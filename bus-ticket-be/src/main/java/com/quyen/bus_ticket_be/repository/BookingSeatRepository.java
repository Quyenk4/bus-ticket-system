package com.quyen.bus_ticket_be.repository;

import com.quyen.bus_ticket_be.entity.BookingSeat;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.UUID;

public interface BookingSeatRepository extends JpaRepository<BookingSeat, UUID> {
    
    @Query("SELECT bs FROM BookingSeat bs JOIN FETCH bs.tripSeat WHERE bs.booking.id = :bookingId")
    List<BookingSeat> findByBookingId(@Param("bookingId") UUID bookingId);
}
