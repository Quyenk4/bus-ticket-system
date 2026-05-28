package com.quyen.bus_ticket_be.service.impl;

import com.quyen.bus_ticket_be.dto.request.RouteRequest;
import com.quyen.bus_ticket_be.dto.response.RouteResponse;
import com.quyen.bus_ticket_be.entity.Route;
import com.quyen.bus_ticket_be.entity.Station;
import com.quyen.bus_ticket_be.exception.AppException;
import com.quyen.bus_ticket_be.exception.ErrorCode;
import com.quyen.bus_ticket_be.repository.RouteRepository;
import com.quyen.bus_ticket_be.repository.StationRepository;
import com.quyen.bus_ticket_be.service.RouteService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.UUID;
import java.util.regex.Pattern;

@Service
@RequiredArgsConstructor
public class RouteServiceImpl implements RouteService {

    private final RouteRepository routeRepository;
    private final StationRepository stationRepository;

    private static final Pattern CODE_PATTERN = Pattern.compile("^[A-Z0-9-]+$");

    @Override
    @Transactional(readOnly = true)
    public Page<RouteResponse> getRoutes(String keyword, UUID departureStationId, UUID arrivalStationId, Boolean active, Pageable pageable) {
        String cleanKeyword = (keyword != null && !keyword.trim().isEmpty()) ? keyword.trim() : null;
        Page<Route> routes = routeRepository.searchRoutes(cleanKeyword, departureStationId, arrivalStationId, active, pageable);
        return routes.map(this::mapToResponse);
    }

    @Override
    @Transactional(readOnly = true)
    public RouteResponse getRouteById(UUID id) {
        Route route = routeRepository.findWithStationsById(id)
                .orElseThrow(() -> new AppException(ErrorCode.ROUTE_NOT_FOUND));
        return mapToResponse(route);
    }

    @Override
    @Transactional
    public RouteResponse createRoute(RouteRequest request) {
        // Validate regex code
        if (!CODE_PATTERN.matcher(request.getCode()).matches()) {
            throw new AppException(ErrorCode.ROUTE_CODE_INVALID);
        }

        // Validate code duplicate
        if (routeRepository.existsByCode(request.getCode())) {
            throw new AppException(ErrorCode.DUPLICATE_CODE, "Mã tuyến đường '" + request.getCode() + "' đã tồn tại");
        }

        // Validate departure & arrival stations different
        if (request.getDepartureStationId().equals(request.getArrivalStationId())) {
            throw new AppException(ErrorCode.INVALID_STATION_RELATION);
        }

        // Fetch stations
        Station departureStation = stationRepository.findById(request.getDepartureStationId())
                .orElseThrow(() -> new AppException(ErrorCode.STATION_NOT_FOUND, "Trạm khởi hành không tồn tại"));

        Station arrivalStation = stationRepository.findById(request.getArrivalStationId())
                .orElseThrow(() -> new AppException(ErrorCode.STATION_NOT_FOUND, "Trạm kết thúc không tồn tại"));

        // Validate active stations
        if (Boolean.FALSE.equals(departureStation.getActive()) || Boolean.FALSE.equals(arrivalStation.getActive())) {
            throw new AppException(ErrorCode.STATION_INACTIVE);
        }

        // Build route
        Route route = Route.builder()
                .code(request.getCode())
                .name(request.getName())
                .departureStation(departureStation)
                .arrivalStation(arrivalStation)
                .distanceKm(request.getDistanceKm())
                .estimatedDurationMinutes(request.getEstimatedDurationMinutes())
                .active(true)
                .build();

        Route savedRoute = routeRepository.save(route);

        Route loadedRoute = routeRepository.findWithStationsById(savedRoute.getId())
                .orElseThrow(() -> new AppException(ErrorCode.ROUTE_NOT_FOUND));

        return mapToResponse(loadedRoute);
    }

    @Override
    @Transactional
    public RouteResponse updateRoute(UUID id, RouteRequest request) {
        Route route = routeRepository.findById(id)
                .orElseThrow(() -> new AppException(ErrorCode.ROUTE_NOT_FOUND));

        // Validate regex code
        if (!CODE_PATTERN.matcher(request.getCode()).matches()) {
            throw new AppException(ErrorCode.ROUTE_CODE_INVALID);
        }

        // Validate code duplicate
        if (routeRepository.existsByCodeAndIdNot(request.getCode(), id)) {
            throw new AppException(ErrorCode.DUPLICATE_CODE, "Mã tuyến đường '" + request.getCode() + "' đã tồn tại");
        }

        // Validate departure & arrival stations different
        if (request.getDepartureStationId().equals(request.getArrivalStationId())) {
            throw new AppException(ErrorCode.INVALID_STATION_RELATION);
        }

        // Fetch stations
        Station departureStation = stationRepository.findById(request.getDepartureStationId())
                .orElseThrow(() -> new AppException(ErrorCode.STATION_NOT_FOUND, "Trạm khởi hành không tồn tại"));

        Station arrivalStation = stationRepository.findById(request.getArrivalStationId())
                .orElseThrow(() -> new AppException(ErrorCode.STATION_NOT_FOUND, "Trạm kết thúc không tồn tại"));

        // Validate active stations
        if (Boolean.FALSE.equals(departureStation.getActive()) || Boolean.FALSE.equals(arrivalStation.getActive())) {
            throw new AppException(ErrorCode.STATION_INACTIVE);
        }

        // Update fields
        route.setCode(request.getCode());
        route.setName(request.getName());
        route.setDepartureStation(departureStation);
        route.setArrivalStation(arrivalStation);
        route.setDistanceKm(request.getDistanceKm());
        route.setEstimatedDurationMinutes(request.getEstimatedDurationMinutes());

        Route savedRoute = routeRepository.save(route);

        Route loadedRoute = routeRepository.findWithStationsById(savedRoute.getId())
                .orElseThrow(() -> new AppException(ErrorCode.ROUTE_NOT_FOUND));

        return mapToResponse(loadedRoute);
    }

    @Override
    @Transactional
    public void changeStatus(UUID id, boolean active) {
        Route route = routeRepository.findById(id)
                .orElseThrow(() -> new AppException(ErrorCode.ROUTE_NOT_FOUND));
        route.setActive(active);
        route.setDeletedAt(active ? null : LocalDateTime.now());
        routeRepository.save(route);
    }

    private RouteResponse mapToResponse(Route route) {
        return RouteResponse.builder()
                .id(route.getId())
                .code(route.getCode())
                .name(route.getName())
                .departureStationId(route.getDepartureStation().getId())
                .departureStationCode(route.getDepartureStation().getCode())
                .departureStationName(route.getDepartureStation().getName())
                .departureStationProvince(route.getDepartureStation().getProvince())
                .departureStationAddress(route.getDepartureStation().getAddress())
                .departureStationLatitude(route.getDepartureStation().getLatitude())
                .departureStationLongitude(route.getDepartureStation().getLongitude())
                .arrivalStationId(route.getArrivalStation().getId())
                .arrivalStationCode(route.getArrivalStation().getCode())
                .arrivalStationName(route.getArrivalStation().getName())
                .arrivalStationProvince(route.getArrivalStation().getProvince())
                .arrivalStationAddress(route.getArrivalStation().getAddress())
                .arrivalStationLatitude(route.getArrivalStation().getLatitude())
                .arrivalStationLongitude(route.getArrivalStation().getLongitude())
                .distanceKm(route.getDistanceKm())
                .estimatedDurationMinutes(route.getEstimatedDurationMinutes())
                .active(route.getActive())
                .createdAt(route.getCreatedAt())
                .updatedAt(route.getUpdatedAt())
                .build();
    }
}
