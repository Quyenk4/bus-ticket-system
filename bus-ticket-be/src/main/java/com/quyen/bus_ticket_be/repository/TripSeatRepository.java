package com.quyen.bus_ticket_be.repository;

import com.quyen.bus_ticket_be.entity.TripSeat;
import com.quyen.bus_ticket_be.entity.TripSeatStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.UUID;

public interface TripSeatRepository extends JpaRepository<TripSeat, UUID> {
    
    List<TripSeat> findByTripIdOrderByFloorNoAscRowIndexAscColumnIndexAscSeatNumberAsc(UUID tripId);

    long countByTripIdAndStatus(UUID tripId, TripSeatStatus status);

    @Modifying
    @Query("DELETE FROM TripSeat ts WHERE ts.trip.id = :tripId")
    void deleteByTripId(UUID tripId);

    @Lock(jakarta.persistence.LockModeType.PESSIMISTIC_WRITE)
    @Query("SELECT ts FROM TripSeat ts WHERE ts.id IN :ids")
    List<TripSeat> findAllByIdInForUpdate(@Param("ids") List<UUID> ids);
}
