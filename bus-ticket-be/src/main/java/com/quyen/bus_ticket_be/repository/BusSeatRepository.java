package com.quyen.bus_ticket_be.repository;

import com.quyen.bus_ticket_be.entity.BusSeat;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface BusSeatRepository extends JpaRepository<BusSeat, UUID> {
    
    List<BusSeat> findAllByBus_IdOrderByFloorNoAscRowIndexAscColumnIndexAscSeatNumberAsc(UUID busId);
    
    boolean existsByBusIdAndSeatNumberAndDeletedAtIsNull(UUID busId, String seatNumber);
}
