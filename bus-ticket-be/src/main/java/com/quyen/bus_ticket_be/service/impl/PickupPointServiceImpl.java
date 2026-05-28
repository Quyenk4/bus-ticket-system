package com.quyen.bus_ticket_be.service.impl;

import com.quyen.bus_ticket_be.dto.request.PointRequest;
import com.quyen.bus_ticket_be.dto.response.PointResponse;
import com.quyen.bus_ticket_be.entity.PickupPoint;
import com.quyen.bus_ticket_be.entity.Station;
import com.quyen.bus_ticket_be.repository.PickupPointRepository;
import com.quyen.bus_ticket_be.repository.StationRepository;
import com.quyen.bus_ticket_be.service.PickupPointService;
import com.quyen.bus_ticket_be.util.MapUrlHelper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class PickupPointServiceImpl implements PickupPointService {

    private final PickupPointRepository pickupPointRepository;
    private final StationRepository stationRepository;

    @Override
    public List<PointResponse> getPickupPointsByStation(UUID stationId) {
        List<PickupPoint> points = pickupPointRepository.findByStationIdOrderByDisplayOrderAsc(stationId);
        return points.stream().map(this::mapToResponse).collect(Collectors.toList());
    }

    @Override
    public PointResponse getPickupPointById(UUID id) {
        PickupPoint point = getPickupPointEntityById(id);
        return mapToResponse(point);
    }

    @Override
    @Transactional
    public PointResponse createPickupPoint(UUID stationId, PointRequest request) {
        Station station = stationRepository.findById(stationId)
                .orElseThrow(() -> new RuntimeException("Station not found"));

        MapUrlHelper.validateCoordinatesPair(request.getLatitude(), request.getLongitude());

        PickupPoint point = PickupPoint.builder()
                .station(station)
                .name(request.getName())
                .address(request.getAddress())
                .latitude(request.getLatitude())
                .longitude(request.getLongitude())
                .displayOrder(request.getDisplayOrder() != null ? request.getDisplayOrder() : 0)
                .active(true)
                .build();

        point = pickupPointRepository.save(point);
        return mapToResponse(point);
    }

    @Override
    @Transactional
    public PointResponse updatePickupPoint(UUID id, PointRequest request) {
        PickupPoint point = getPickupPointEntityById(id);
        
        MapUrlHelper.validateCoordinatesPair(request.getLatitude(), request.getLongitude());

        point.setName(request.getName());
        point.setAddress(request.getAddress());
        point.setLatitude(request.getLatitude());
        point.setLongitude(request.getLongitude());
        if (request.getDisplayOrder() != null) {
            point.setDisplayOrder(request.getDisplayOrder());
        }

        point = pickupPointRepository.save(point);
        return mapToResponse(point);
    }

    @Override
    @Transactional
    public void changeStatus(UUID id, boolean active) {
        PickupPoint point = getPickupPointEntityById(id);
        point.setActive(active);
        point.setDeletedAt(active ? null : LocalDateTime.now());
        pickupPointRepository.save(point);
    }

    private PickupPoint getPickupPointEntityById(UUID id) {
        return pickupPointRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Pickup point not found"));
    }

    private PointResponse mapToResponse(PickupPoint point) {
        return PointResponse.builder()
                .id(point.getId())
                .stationId(point.getStation().getId())
                .name(point.getName())
                .address(point.getAddress())
                .latitude(point.getLatitude())
                .longitude(point.getLongitude())
                .mapUrl(MapUrlHelper.generateGoogleMapUrl(point.getLatitude(), point.getLongitude()))
                .displayOrder(point.getDisplayOrder())
                .active(point.getActive())
                .createdAt(point.getCreatedAt())
                .updatedAt(point.getUpdatedAt())
                .build();
    }
}
