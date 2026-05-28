package com.quyen.bus_ticket_be.service;

import com.quyen.bus_ticket_be.dto.request.DriverRequest;
import com.quyen.bus_ticket_be.dto.response.DriverResponse;
import com.quyen.bus_ticket_be.entity.LicenseClass;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.UUID;

public interface DriverService {
    Page<DriverResponse> getDrivers(String keyword, Boolean active, Boolean available, LicenseClass licenseClass, UUID departureStationId, java.time.LocalDateTime departureTime, Pageable pageable);
    DriverResponse getDriverById(UUID id);
    DriverResponse createDriver(DriverRequest request);
    DriverResponse updateDriver(UUID id, DriverRequest request);
    void changeStatus(UUID id, boolean active);
    void changeAvailability(UUID id, boolean available);
}
