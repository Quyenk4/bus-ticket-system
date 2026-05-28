package com.quyen.bus_ticket_be.repository;

import com.quyen.bus_ticket_be.entity.PickupPoint;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface PickupPointRepository extends JpaRepository<PickupPoint, UUID> {
    List<PickupPoint> findByStationIdAndActiveTrueOrderByDisplayOrderAsc(UUID stationId);
    List<PickupPoint> findByStationIdOrderByDisplayOrderAsc(UUID stationId);
}
