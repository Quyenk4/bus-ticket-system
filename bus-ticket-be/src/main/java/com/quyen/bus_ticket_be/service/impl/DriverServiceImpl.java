package com.quyen.bus_ticket_be.service.impl;

import com.quyen.bus_ticket_be.dto.request.DriverRequest;
import com.quyen.bus_ticket_be.dto.response.DriverResponse;
import com.quyen.bus_ticket_be.entity.Driver;
import com.quyen.bus_ticket_be.entity.LicenseClass;
import com.quyen.bus_ticket_be.exception.AppException;
import com.quyen.bus_ticket_be.exception.ErrorCode;
import com.quyen.bus_ticket_be.repository.DriverRepository;
import com.quyen.bus_ticket_be.service.DriverService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class DriverServiceImpl implements DriverService {

    private final DriverRepository driverRepository;

    @Override
    @Transactional(readOnly = true)
    public Page<DriverResponse> getDrivers(String keyword, Boolean active, Boolean available, LicenseClass licenseClass, UUID departureStationId, LocalDateTime departureTime, Pageable pageable) {
        String cleanSearch = (keyword != null && !keyword.trim().isEmpty()) ? keyword.trim() : null;
        Page<Driver> drivers = driverRepository.searchDrivers(cleanSearch, active, available, licenseClass, pageable);
        if (departureStationId != null && departureTime != null) {
            java.util.List<DriverResponse> assignableList = drivers.stream()
                .filter(d -> d.getCurrentStation() == null || d.getCurrentStation().getId().equals(departureStationId))
                .filter(d -> d.getAvailableFrom() == null || !d.getAvailableFrom().isAfter(departureTime))
                .map(this::mapToResponse)
                .collect(java.util.stream.Collectors.toList());
            return new org.springframework.data.domain.PageImpl<>(assignableList, pageable, assignableList.size());
        }
        return drivers.map(this::mapToResponse);
    }

    @Override
    @Transactional(readOnly = true)
    public DriverResponse getDriverById(UUID id) {
        Driver driver = driverRepository.findById(id)
                .orElseThrow(() -> new AppException(ErrorCode.DRIVER_NOT_FOUND));
        return mapToResponse(driver);
    }

    @Override
    @Transactional
    public DriverResponse createDriver(DriverRequest request) {
        validateUniqueFields(request, null);

        Driver driver = Driver.builder()
                .code(request.getCode().trim().toUpperCase())
                .fullName(request.getFullName().trim())
                .phone(request.getPhone().trim())
                .email(request.getEmail() != null && !request.getEmail().trim().isEmpty() ? request.getEmail().trim() : null)
                .dateOfBirth(request.getDateOfBirth())
                .gender(request.getGender() != null ? request.getGender().trim() : null)
                .address(request.getAddress() != null ? request.getAddress().trim() : null)
                .nationalId(request.getNationalId().trim())
                .licenseNumber(request.getLicenseNumber().trim())
                .licenseClass(request.getLicenseClass())
                .licenseExpiryDate(request.getLicenseExpiryDate())
                .yearsOfExperience(request.getYearsOfExperience())
                .active(true)
                .available(true)
                .build();

        driver = driverRepository.save(driver);
        return mapToResponse(driver);
    }

    @Override
    @Transactional
    public DriverResponse updateDriver(UUID id, DriverRequest request) {
        Driver driver = driverRepository.findById(id)
                .orElseThrow(() -> new AppException(ErrorCode.DRIVER_NOT_FOUND));

        validateUniqueFields(request, id);

        driver.setCode(request.getCode().trim().toUpperCase());
        driver.setFullName(request.getFullName().trim());
        driver.setPhone(request.getPhone().trim());
        driver.setEmail(request.getEmail() != null && !request.getEmail().trim().isEmpty() ? request.getEmail().trim() : null);
        driver.setDateOfBirth(request.getDateOfBirth());
        driver.setGender(request.getGender() != null ? request.getGender().trim() : null);
        driver.setAddress(request.getAddress() != null ? request.getAddress().trim() : null);
        driver.setNationalId(request.getNationalId().trim());
        driver.setLicenseNumber(request.getLicenseNumber().trim());
        driver.setLicenseClass(request.getLicenseClass());
        driver.setLicenseExpiryDate(request.getLicenseExpiryDate());
        driver.setYearsOfExperience(request.getYearsOfExperience());

        driver = driverRepository.save(driver);
        return mapToResponse(driver);
    }

    @Override
    @Transactional
    public void changeStatus(UUID id, boolean active) {
        Driver driver = driverRepository.findById(id)
                .orElseThrow(() -> new AppException(ErrorCode.DRIVER_NOT_FOUND));

        driver.setActive(active);
        if (active) {
            driver.setDeletedAt(null);
        } else {
            driver.setDeletedAt(LocalDateTime.now());
        }

        driverRepository.save(driver);
    }

    @Override
    @Transactional
    public void changeAvailability(UUID id, boolean available) {
        Driver driver = driverRepository.findById(id)
                .orElseThrow(() -> new AppException(ErrorCode.DRIVER_NOT_FOUND));

        driver.setAvailable(available);
        driverRepository.save(driver);
    }

    private void validateUniqueFields(DriverRequest request, UUID id) {
        if (request.getLicenseExpiryDate() != null && request.getLicenseExpiryDate().isBefore(java.time.LocalDate.now().plusDays(1))) {
            throw new AppException(ErrorCode.INVALID_LICENSE_EXPIRY_DATE);
        }

        if (id == null) {
            if (driverRepository.existsByCodeAndDeletedAtIsNull(request.getCode())) {
                throw new AppException(ErrorCode.DRIVER_CODE_ALREADY_EXISTS);
            }
            if (driverRepository.existsByPhoneAndDeletedAtIsNull(request.getPhone())) {
                throw new AppException(ErrorCode.DRIVER_PHONE_ALREADY_EXISTS);
            }
            if (request.getEmail() != null && !request.getEmail().trim().isEmpty() && 
                driverRepository.existsByEmailAndDeletedAtIsNull(request.getEmail())) {
                throw new AppException(ErrorCode.DRIVER_EMAIL_ALREADY_EXISTS);
            }
            if (driverRepository.existsByNationalIdAndDeletedAtIsNull(request.getNationalId())) {
                throw new AppException(ErrorCode.DRIVER_NATIONAL_ID_ALREADY_EXISTS);
            }
            if (driverRepository.existsByLicenseNumberAndDeletedAtIsNull(request.getLicenseNumber())) {
                throw new AppException(ErrorCode.DRIVER_LICENSE_ALREADY_EXISTS);
            }
        } else {
            if (driverRepository.existsByCodeAndIdNotAndDeletedAtIsNull(request.getCode(), id)) {
                throw new AppException(ErrorCode.DRIVER_CODE_ALREADY_EXISTS);
            }
            if (driverRepository.existsByPhoneAndIdNotAndDeletedAtIsNull(request.getPhone(), id)) {
                throw new AppException(ErrorCode.DRIVER_PHONE_ALREADY_EXISTS);
            }
            if (request.getEmail() != null && !request.getEmail().trim().isEmpty() && 
                driverRepository.existsByEmailAndIdNotAndDeletedAtIsNull(request.getEmail(), id)) {
                throw new AppException(ErrorCode.DRIVER_EMAIL_ALREADY_EXISTS);
            }
            if (driverRepository.existsByNationalIdAndIdNotAndDeletedAtIsNull(request.getNationalId(), id)) {
                throw new AppException(ErrorCode.DRIVER_NATIONAL_ID_ALREADY_EXISTS);
            }
            if (driverRepository.existsByLicenseNumberAndIdNotAndDeletedAtIsNull(request.getLicenseNumber(), id)) {
                throw new AppException(ErrorCode.DRIVER_LICENSE_ALREADY_EXISTS);
            }
        }
    }

    private DriverResponse mapToResponse(Driver driver) {
        return DriverResponse.builder()
                .id(driver.getId())
                .code(driver.getCode())
                .fullName(driver.getFullName())
                .phone(driver.getPhone())
                .email(driver.getEmail())
                .dateOfBirth(driver.getDateOfBirth())
                .gender(driver.getGender())
                .address(driver.getAddress())
                .nationalId(driver.getNationalId())
                .licenseNumber(driver.getLicenseNumber())
                .licenseClass(driver.getLicenseClass())
                .licenseClassLabel(getLicenseClassLabel(driver.getLicenseClass()))
                .licenseExpiryDate(driver.getLicenseExpiryDate())
                .yearsOfExperience(driver.getYearsOfExperience())
                .active(driver.getActive())
                .activeLabel(driver.getActive() != null && driver.getActive() ? "Đang làm việc" : "Đã nghỉ việc")
                .available(driver.getAvailable())
                .availableLabel(driver.getAvailable() != null && driver.getAvailable() ? "Sẵn sàng" : "Đang bận")
                .currentStationId(driver.getCurrentStation() != null ? driver.getCurrentStation().getId() : null)
                .currentStationName(driver.getCurrentStation() != null ? driver.getCurrentStation().getName() : null)
                .availableFrom(driver.getAvailableFrom())
                .createdAt(driver.getCreatedAt())
                .updatedAt(driver.getUpdatedAt())
                .build();
    }

    private String getLicenseClassLabel(LicenseClass type) {
        if (type == null) return null;
        switch (type) {
            case B2: return "Hạng B2";
            case C: return "Hạng C";
            case D: return "Hạng D";
            case E: return "Hạng E";
            case FC: return "Hạng FC";
            default: return type.name();
        }
    }
}
