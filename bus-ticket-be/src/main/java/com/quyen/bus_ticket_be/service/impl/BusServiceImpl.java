package com.quyen.bus_ticket_be.service.impl;

import com.quyen.bus_ticket_be.dto.request.BusRequest;
import com.quyen.bus_ticket_be.dto.response.BusResponse;
import com.quyen.bus_ticket_be.dto.response.BusSeatResponse;
import com.quyen.bus_ticket_be.entity.Bus;
import com.quyen.bus_ticket_be.entity.BusSeat;
import com.quyen.bus_ticket_be.entity.BusType;
import com.quyen.bus_ticket_be.entity.SeatType;
import com.quyen.bus_ticket_be.exception.AppException;
import com.quyen.bus_ticket_be.exception.ErrorCode;
import com.quyen.bus_ticket_be.repository.BusRepository;
import com.quyen.bus_ticket_be.repository.BusSeatRepository;
import com.quyen.bus_ticket_be.repository.TripRepository;
import com.quyen.bus_ticket_be.service.BusSeatGenerationService;
import com.quyen.bus_ticket_be.service.BusService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class BusServiceImpl implements BusService {

    private final BusRepository busRepository;
    private final BusSeatRepository busSeatRepository;
    private final TripRepository tripRepository;
    private final BusSeatGenerationService busSeatGenerationService;

    @Override
    @Transactional(readOnly = true)
    public Page<BusResponse> getBuses(String keyword, Boolean active, BusType busType, UUID departureStationId, LocalDateTime departureTime, Pageable pageable) {
        String cleanSearch = (keyword != null && !keyword.trim().isEmpty()) ? keyword.trim() : null;
        Page<Bus> buses = busRepository.searchBuses(cleanSearch, active, busType, pageable);
        if (departureStationId != null && departureTime != null) {
            List<BusResponse> assignableList = buses.stream()
                .filter(b -> b.getCurrentStation() == null || b.getCurrentStation().getId().equals(departureStationId))
                .filter(b -> b.getAvailableFrom() == null || !b.getAvailableFrom().isAfter(departureTime))
                .map(this::mapToResponse)
                .collect(Collectors.toList());
            return new org.springframework.data.domain.PageImpl<>(assignableList, pageable, assignableList.size());
        }
        return buses.map(this::mapToResponse);
    }

    @Override
    @Transactional(readOnly = true)
    public BusResponse getBusById(UUID id) {
        Bus bus = busRepository.findByIdAndDeletedAtIsNull(id)
                .orElseThrow(() -> new AppException(ErrorCode.BUS_NOT_FOUND));
        return mapToResponse(bus);
    }

    @Override
    @Transactional
    public BusResponse createBus(BusRequest request) {
        if (busRepository.existsByCodeAndDeletedAtIsNull(request.getCode())) {
            throw new AppException(ErrorCode.DUPLICATE_BUS_CODE);
        }
        if (busRepository.existsByLicensePlateAndDeletedAtIsNull(request.getLicensePlate())) {
            throw new AppException(ErrorCode.DUPLICATE_LICENSE_PLATE);
        }

        int seatCount = resolveSeatCount(request.getBusType());

        Bus bus = Bus.builder()
                .code(request.getCode())
                .name(request.getName())
                .licensePlate(request.getLicensePlate())
                .busType(request.getBusType())
                .seatCount(seatCount)
                .active(true)
                .build();

        // Generate seats
        List<BusSeat> seats = busSeatGenerationService.generateSeats(bus);
        bus.setSeats(seats);

        bus = busRepository.save(bus);
        return mapToResponse(bus);
    }

    @Override
    @Transactional
    public BusResponse updateBus(UUID id, BusRequest request) {
        Bus bus = busRepository.findByIdAndDeletedAtIsNull(id)
                .orElseThrow(() -> new AppException(ErrorCode.BUS_NOT_FOUND));

        if (busRepository.existsByCodeAndIdNotAndDeletedAtIsNull(request.getCode(), id)) {
            throw new AppException(ErrorCode.DUPLICATE_BUS_CODE);
        }
        if (busRepository.existsByLicensePlateAndIdNotAndDeletedAtIsNull(request.getLicensePlate(), id)) {
            throw new AppException(ErrorCode.DUPLICATE_LICENSE_PLATE);
        }

        // Only update allowed fields (name, licensePlate)
        // Ignoring code and busType from request to prevent layout issues
        bus.setName(request.getName());
        bus.setLicensePlate(request.getLicensePlate());

        bus = busRepository.save(bus);
        return mapToResponse(bus);
    }

    @Override
    @Transactional
    public void changeStatus(UUID id, boolean active) {
        Bus bus = busRepository.findById(id)
                .orElseThrow(() -> new AppException(ErrorCode.BUS_NOT_FOUND));

        bus.setActive(active);
        
        if (active) {
            bus.setDeletedAt(null);
        } else {
            bus.setDeletedAt(LocalDateTime.now());
        }

        busRepository.save(bus);
    }

    @Override
    @Transactional
    public BusSeatResponse changeSeatStatus(UUID busId, UUID seatId, boolean active) {
        if (!busRepository.existsById(busId)) {
            throw new AppException(ErrorCode.BUS_NOT_FOUND);
        }

        BusSeat seat = busSeatRepository.findById(seatId)
                .orElseThrow(() -> new AppException(ErrorCode.SEAT_NOT_FOUND));

        if (seat.getBus() == null || !seat.getBus().getId().equals(busId)) {
            throw new AppException(ErrorCode.SEAT_NOT_FOUND);
        }

        seat.setActive(active);
        if (active) {
            seat.setDeletedAt(null);
        } else {
            seat.setDeletedAt(LocalDateTime.now());
        }

        seat = busSeatRepository.save(seat);
        return mapToSeatResponse(seat);
    }

    @Override
    @Transactional(readOnly = true)
    public List<BusSeatResponse> getBusSeats(UUID busId) {
        // Ensure bus exists
        if (!busRepository.existsById(busId)) {
            throw new AppException(ErrorCode.BUS_NOT_FOUND);
        }
        List<BusSeat> seats = busSeatRepository.findAllByBus_IdOrderByFloorNoAscRowIndexAscColumnIndexAscSeatNumberAsc(busId);
        return seats.stream().map(this::mapToSeatResponse).collect(Collectors.toList());
    }

    private BusResponse mapToResponse(Bus bus) {
        return BusResponse.builder()
                .id(bus.getId())
                .code(bus.getCode())
                .name(bus.getName())
                .licensePlate(bus.getLicensePlate())
                .busType(bus.getBusType())
                .busTypeLabel(getBusTypeLabel(bus.getBusType()))
                .seatCount(bus.getSeatCount())
                .active(bus.getActive())
                .currentStationId(bus.getCurrentStation() != null ? bus.getCurrentStation().getId() : null)
                .currentStationName(bus.getCurrentStation() != null ? bus.getCurrentStation().getName() : null)
                .availableFrom(bus.getAvailableFrom())
                .createdAt(bus.getCreatedAt())
                .updatedAt(bus.getUpdatedAt())
                .build();
    }

    private BusSeatResponse mapToSeatResponse(BusSeat seat) {
        return BusSeatResponse.builder()
                .id(seat.getId())
                .busId(seat.getBus() != null ? seat.getBus().getId() : null)
                .seatNumber(seat.getSeatNumber())
                .floorNo(seat.getFloorNo())
                .rowIndex(seat.getRowIndex())
                .columnIndex(seat.getColumnIndex())
                .seatType(seat.getSeatType())
                .seatTypeLabel(getSeatTypeLabel(seat.getSeatType()))
                .active(seat.getActive())
                .createdAt(seat.getCreatedAt())
                .updatedAt(seat.getUpdatedAt())
                .build();
    }

    private String getBusTypeLabel(BusType type) {
        if (type == null) return null;
        switch (type) {
            case SEAT_16: return "Xe 16 chỗ";
            case SEAT_29: return "Xe 29 chỗ";
            case SEAT_45: return "Xe 45 chỗ";
            case SLEEPER_34: return "Xe giường nằm 34 chỗ";
            case SLEEPER_40: return "Xe giường nằm 40 chỗ";
            case VIP_22: return "Xe VIP 22 chỗ";
            default: return type.name();
        }
    }

    private int resolveSeatCount(BusType type) {
        if (type == null) return 0;
        switch (type) {
            case SEAT_16: return 16;
            case SEAT_29: return 29;
            case SEAT_45: return 45;
            case SLEEPER_34: return 34;
            case SLEEPER_40: return 40;
            case VIP_22: return 22;
            default: return 0;
        }
    }

    private String getSeatTypeLabel(SeatType type) {
        if (type == null) return null;
        switch (type) {
            case NORMAL: return "Ghế thường";
            case VIP: return "Ghế VIP";
            case BED: return "Giường nằm";
            default: return type.name();
        }
    }
}
