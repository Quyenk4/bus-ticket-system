package com.quyen.bus_ticket_be.service;

import com.quyen.bus_ticket_be.dto.request.PointRequest;
import com.quyen.bus_ticket_be.dto.response.PointResponse;

import java.util.List;
import java.util.UUID;

public interface DropoffPointService {
    List<PointResponse> getDropoffPointsByStation(UUID stationId);
    PointResponse getDropoffPointById(UUID id);
    PointResponse createDropoffPoint(UUID stationId, PointRequest request);
    PointResponse updateDropoffPoint(UUID id, PointRequest request);
    void changeStatus(UUID id, boolean active);
}
