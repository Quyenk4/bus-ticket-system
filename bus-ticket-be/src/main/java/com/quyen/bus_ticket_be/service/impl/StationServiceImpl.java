package com.quyen.bus_ticket_be.service.impl;

import com.quyen.bus_ticket_be.dto.request.StationRequest;
import com.quyen.bus_ticket_be.dto.response.StationResponse;
import com.quyen.bus_ticket_be.entity.Station;
import com.quyen.bus_ticket_be.repository.StationRepository;
import com.quyen.bus_ticket_be.service.StationService;
import com.quyen.bus_ticket_be.util.MapUrlHelper;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class StationServiceImpl implements StationService {

    private final StationRepository stationRepository;

    @Override
    public Page<StationResponse> getStations(String search, Boolean active, Pageable pageable) {
        Page<Station> stations;
        boolean hasSearch = search != null && !search.trim().isEmpty();
        if (hasSearch) {
            String cleanSearch = search.trim();
            if (active != null) {
                stations = stationRepository.searchStationsWithActive(cleanSearch, active, pageable);
            } else {
                stations = stationRepository.searchAllStations(cleanSearch, pageable);
            }
        } else {
            if (active != null) {
                stations = stationRepository.findAllByActive(active, pageable);
            } else {
                stations = stationRepository.findAll(pageable);
            }
        }
        return stations.map(this::mapToResponse);
    }

    @Override
    public StationResponse getStationById(UUID id) {
        Station station = getStationEntityById(id);
        return mapToResponse(station);
    }

    @Override
    @Transactional
    public StationResponse createStation(StationRequest request) {
        if (stationRepository.existsByCode(request.getCode())) {
            throw new RuntimeException("Station code already exists");
        }

        MapUrlHelper.validateCoordinatesPair(request.getLatitude(), request.getLongitude());

        Station station = Station.builder()
                .code(request.getCode())
                .name(request.getName())
                .address(request.getAddress())
                .province(request.getProvince())
                .latitude(request.getLatitude())
                .longitude(request.getLongitude())
                .active(true)
                .build();

        station = stationRepository.save(station);
        return mapToResponse(station);
    }

    @Override
    @Transactional
    public StationResponse updateStation(UUID id, StationRequest request) {
        Station station = getStationEntityById(id);

        if (stationRepository.existsByCodeAndIdNot(request.getCode(), id)) {
            throw new RuntimeException("Station code already exists");
        }

        MapUrlHelper.validateCoordinatesPair(request.getLatitude(), request.getLongitude());

        station.setCode(request.getCode());
        station.setName(request.getName());
        station.setAddress(request.getAddress());
        station.setProvince(request.getProvince());
        station.setLatitude(request.getLatitude());
        station.setLongitude(request.getLongitude());

        station = stationRepository.save(station);
        return mapToResponse(station);
    }

    @Override
    @Transactional
    public void changeStatus(UUID id, boolean active) {
        Station station = getStationEntityById(id);
        station.setActive(active);
        station.setDeletedAt(active ? null : LocalDateTime.now());
        stationRepository.save(station);
    }

    private Station getStationEntityById(UUID id) {
        return stationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Station not found"));
    }

    private StationResponse mapToResponse(Station station) {
        return StationResponse.builder()
                .id(station.getId())
                .code(station.getCode())
                .name(station.getName())
                .address(station.getAddress())
                .province(station.getProvince())
                .latitude(station.getLatitude())
                .longitude(station.getLongitude())
                .mapUrl(MapUrlHelper.generateGoogleMapUrl(station.getLatitude(), station.getLongitude()))
                .active(station.getActive())
                .createdAt(station.getCreatedAt())
                .updatedAt(station.getUpdatedAt())
                .build();
    }
}
