package com.quyen.bus_ticket_be.service;

import com.quyen.bus_ticket_be.dto.request.BusRequest;
import com.quyen.bus_ticket_be.dto.response.BusResponse;
import com.quyen.bus_ticket_be.dto.response.BusSeatResponse;
import com.quyen.bus_ticket_be.entity.BusType;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;
import java.util.UUID;

public interface BusService {
    Page<BusResponse> getBuses(String keyword, Boolean active, BusType busType, UUID departureStationId, java.time.LocalDateTime departureTime, Pageable pageable);
    BusResponse getBusById(UUID id);
    BusResponse createBus(BusRequest request);
    BusResponse updateBus(UUID id, BusRequest request);
    void changeStatus(UUID id, boolean active);
    BusSeatResponse changeSeatStatus(UUID busId, UUID seatId, boolean active);
    List<BusSeatResponse> getBusSeats(UUID busId);
}
