package com.quyen.bus_ticket_be.service.impl;

import com.quyen.bus_ticket_be.dto.request.FareRequest;
import com.quyen.bus_ticket_be.dto.response.FareResponse;
import com.quyen.bus_ticket_be.entity.BusType;
import com.quyen.bus_ticket_be.entity.Fare;
import com.quyen.bus_ticket_be.entity.Route;
import com.quyen.bus_ticket_be.exception.AppException;
import com.quyen.bus_ticket_be.exception.ErrorCode;
import com.quyen.bus_ticket_be.repository.FareRepository;
import com.quyen.bus_ticket_be.repository.RouteRepository;
import com.quyen.bus_ticket_be.service.FareService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class FareServiceImpl implements FareService {

    private final FareRepository fareRepository;
    private final RouteRepository routeRepository;

    @Override
    public Page<FareResponse> getFares(String keyword, UUID routeId, BusType busType, Boolean active, Pageable pageable) {
        return fareRepository.searchFares(keyword, routeId, busType, active, pageable)
                .map(this::mapToResponse);
    }

    @Override
    public FareResponse getFareById(UUID id) {
        Fare fare = fareRepository.findById(id)
                .orElseThrow(() -> new AppException(ErrorCode.FARE_NOT_FOUND));
        return mapToResponse(fare);
    }

    @Override
    @Transactional
    public FareResponse createFare(FareRequest request) {
        String code = request.getCode().trim().toUpperCase();
        
        if (!code.matches("^[A-Z0-9-]+$")) {
            throw new AppException(ErrorCode.FARE_CODE_INVALID);
        }

        if (fareRepository.existsByCode(code)) {
            throw new AppException(ErrorCode.FARE_CODE_ALREADY_EXISTS);
        }

        Route route = routeRepository.findById(request.getRouteId())
                .orElseThrow(() -> new AppException(ErrorCode.ROUTE_NOT_FOUND));
                
        if (Boolean.FALSE.equals(route.getActive())) {
            throw new AppException(ErrorCode.ROUTE_NOT_AVAILABLE);
        }

        if (fareRepository.existsByRoute_IdAndBusTypeAndActiveTrue(route.getId(), request.getBusType())) {
            throw new AppException(ErrorCode.FARE_ALREADY_EXISTS);
        }

        String currency = request.getCurrency() == null || request.getCurrency().trim().isEmpty() ? "VND" : request.getCurrency().trim().toUpperCase();
        if (!"VND".equals(currency)) {
            throw new AppException(ErrorCode.INVALID_CURRENCY);
        }

        Fare fare = Fare.builder()
                .code(code)
                .route(route)
                .busType(request.getBusType())
                .price(request.getPrice())
                .currency(currency)
                .active(true)
                .build();

        Fare savedFare = fareRepository.save(fare);
        return mapToResponse(savedFare);
    }

    @Override
    @Transactional
    public FareResponse updateFare(UUID id, FareRequest request) {
        Fare fare = fareRepository.findById(id)
                .orElseThrow(() -> new AppException(ErrorCode.FARE_NOT_FOUND));

        String code = request.getCode().trim().toUpperCase();

        if (!code.matches("^[A-Z0-9-]+$")) {
            throw new AppException(ErrorCode.FARE_CODE_INVALID);
        }

        if (!fare.getCode().equals(code) && fareRepository.existsByCodeAndIdNot(code, id)) {
            throw new AppException(ErrorCode.FARE_CODE_ALREADY_EXISTS);
        }

        Route route = routeRepository.findById(request.getRouteId())
                .orElseThrow(() -> new AppException(ErrorCode.ROUTE_NOT_FOUND));

        if (Boolean.FALSE.equals(route.getActive())) {
            throw new AppException(ErrorCode.ROUTE_NOT_AVAILABLE);
        }

        if (fareRepository.existsByRoute_IdAndBusTypeAndActiveTrueAndIdNot(route.getId(), request.getBusType(), id)) {
            throw new AppException(ErrorCode.FARE_ALREADY_EXISTS);
        }

        String currency = request.getCurrency() == null || request.getCurrency().trim().isEmpty() ? "VND" : request.getCurrency().trim().toUpperCase();
        if (!"VND".equals(currency)) {
            throw new AppException(ErrorCode.INVALID_CURRENCY);
        }

        fare.setCode(code);
        fare.setRoute(route);
        fare.setBusType(request.getBusType());
        fare.setPrice(request.getPrice());
        fare.setCurrency(currency);

        Fare savedFare = fareRepository.save(fare);
        return mapToResponse(savedFare);
    }

    @Override
    @Transactional
    public FareResponse updateFareStatus(UUID id, boolean active) {
        Fare fare = fareRepository.findById(id)
                .orElseThrow(() -> new AppException(ErrorCode.FARE_NOT_FOUND));

        if (active && !fare.isActive()) {
            if (fareRepository.existsByRoute_IdAndBusTypeAndActiveTrueAndIdNot(fare.getRoute().getId(), fare.getBusType(), fare.getId())) {
                throw new AppException(ErrorCode.FARE_ALREADY_EXISTS);
            }
        }

        fare.setActive(active);
        fare.setDeletedAt(active ? null : LocalDateTime.now());

        Fare savedFare = fareRepository.save(fare);
        return mapToResponse(savedFare);
    }

    @Override
    public FareResponse suggestFare(UUID routeId, BusType busType) {
        Fare fare = fareRepository.findByRoute_IdAndBusTypeAndActiveTrue(routeId, busType)
                .orElseThrow(() -> new AppException(ErrorCode.FARE_NOT_AVAILABLE));
        return mapToResponse(fare);
    }

    private FareResponse mapToResponse(Fare fare) {
        return FareResponse.builder()
                .id(fare.getId())
                .code(fare.getCode())
                .routeId(fare.getRoute().getId())
                .routeCode(fare.getRoute().getCode())
                .routeName(fare.getRoute().getName())
                .departureStationName(fare.getRoute().getDepartureStation() != null ? fare.getRoute().getDepartureStation().getName() : null)
                .arrivalStationName(fare.getRoute().getArrivalStation() != null ? fare.getRoute().getArrivalStation().getName() : null)
                .busType(fare.getBusType())
                .busTypeLabel(getBusTypeLabel(fare.getBusType()))
                .price(fare.getPrice())
                .currency(fare.getCurrency())
                .active(fare.isActive())
                .deletedAt(fare.getDeletedAt())
                .createdAt(fare.getCreatedAt())
                .updatedAt(fare.getUpdatedAt())
                .build();
    }

    private String getBusTypeLabel(BusType type) {
        if (type == null) return "";
        switch (type) {
            case SEAT_16: return "Ghế ngồi 16 chỗ";
            case SEAT_29: return "Ghế ngồi 29 chỗ";
            case SEAT_45: return "Ghế ngồi 45 chỗ";
            case SLEEPER_34: return "Giường nằm 34 chỗ";
            case SLEEPER_40: return "Giường nằm 40 chỗ";
            case VIP_22: return "Limousine 22 phòng";
            default: return type.name();
        }
    }
}
