package com.quyen.bus_ticket_be.service;

import com.quyen.bus_ticket_be.dto.request.PointRequest;
import com.quyen.bus_ticket_be.dto.response.PointResponse;

import java.util.List;
import java.util.UUID;

public interface PickupPointService {
    List<PointResponse> getPickupPointsByStation(UUID stationId);
    PointResponse getPickupPointById(UUID id);
    PointResponse createPickupPoint(UUID stationId, PointRequest request);
    PointResponse updatePickupPoint(UUID id, PointRequest request);
    void changeStatus(UUID id, boolean active);
}
