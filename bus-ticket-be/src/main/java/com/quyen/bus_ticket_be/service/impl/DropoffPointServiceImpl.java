package com.quyen.bus_ticket_be.service.impl;

import com.quyen.bus_ticket_be.dto.request.PointRequest;
import com.quyen.bus_ticket_be.dto.response.PointResponse;
import com.quyen.bus_ticket_be.entity.DropoffPoint;
import com.quyen.bus_ticket_be.entity.Station;
import com.quyen.bus_ticket_be.repository.DropoffPointRepository;
import com.quyen.bus_ticket_be.repository.StationRepository;
import com.quyen.bus_ticket_be.service.DropoffPointService;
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
public class DropoffPointServiceImpl implements DropoffPointService {

    private final DropoffPointRepository dropoffPointRepository;
    private final StationRepository stationRepository;

    @Override
    public List<PointResponse> getDropoffPointsByStation(UUID stationId) {
        List<DropoffPoint> points = dropoffPointRepository.findByStationIdOrderByDisplayOrderAsc(stationId);
        return points.stream().map(this::mapToResponse).collect(Collectors.toList());
    }

    @Override
    public PointResponse getDropoffPointById(UUID id) {
        DropoffPoint point = getDropoffPointEntityById(id);
        return mapToResponse(point);
    }

    @Override
    @Transactional
    public PointResponse createDropoffPoint(UUID stationId, PointRequest request) {
        Station station = stationRepository.findById(stationId)
                .orElseThrow(() -> new RuntimeException("Station not found"));

        MapUrlHelper.validateCoordinatesPair(request.getLatitude(), request.getLongitude());

        DropoffPoint point = DropoffPoint.builder()
                .station(station)
                .name(request.getName())
                .address(request.getAddress())
                .latitude(request.getLatitude())
                .longitude(request.getLongitude())
                .displayOrder(request.getDisplayOrder() != null ? request.getDisplayOrder() : 0)
                .active(true)
                .build();

        point = dropoffPointRepository.save(point);
        return mapToResponse(point);
    }

    @Override
    @Transactional
    public PointResponse updateDropoffPoint(UUID id, PointRequest request) {
        DropoffPoint point = getDropoffPointEntityById(id);
        
        MapUrlHelper.validateCoordinatesPair(request.getLatitude(), request.getLongitude());

        point.setName(request.getName());
        point.setAddress(request.getAddress());
        point.setLatitude(request.getLatitude());
        point.setLongitude(request.getLongitude());
        if (request.getDisplayOrder() != null) {
            point.setDisplayOrder(request.getDisplayOrder());
        }

        point = dropoffPointRepository.save(point);
        return mapToResponse(point);
    }

    @Override
    @Transactional
    public void changeStatus(UUID id, boolean active) {
        DropoffPoint point = getDropoffPointEntityById(id);
        point.setActive(active);
        point.setDeletedAt(active ? null : LocalDateTime.now());
        dropoffPointRepository.save(point);
    }

    private DropoffPoint getDropoffPointEntityById(UUID id) {
        return dropoffPointRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Dropoff point not found"));
    }

    private PointResponse mapToResponse(DropoffPoint point) {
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
