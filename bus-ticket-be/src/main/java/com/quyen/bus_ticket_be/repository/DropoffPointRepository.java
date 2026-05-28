package com.quyen.bus_ticket_be.repository;

import com.quyen.bus_ticket_be.entity.DropoffPoint;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface DropoffPointRepository extends JpaRepository<DropoffPoint, UUID> {
    List<DropoffPoint> findByStationIdAndActiveTrueOrderByDisplayOrderAsc(UUID stationId);
    List<DropoffPoint> findByStationIdOrderByDisplayOrderAsc(UUID stationId);
}
