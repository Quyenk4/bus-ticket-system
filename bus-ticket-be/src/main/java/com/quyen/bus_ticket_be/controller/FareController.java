package com.quyen.bus_ticket_be.controller;

import com.quyen.bus_ticket_be.dto.request.FareRequest;
import com.quyen.bus_ticket_be.dto.ApiResponse;
import com.quyen.bus_ticket_be.dto.response.FareResponse;
import com.quyen.bus_ticket_be.entity.BusType;
import com.quyen.bus_ticket_be.service.FareService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/v1/fares")
@RequiredArgsConstructor
public class FareController {

    private final FareService fareService;

    @GetMapping
    @PreAuthorize("hasAnyAuthority('ADMIN', 'STAFF')")
    public ApiResponse<Page<FareResponse>> getFares(
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) UUID routeId,
            @RequestParam(required = false) BusType busType,
            @RequestParam(required = false) Boolean active,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("createdAt").descending());
        return ApiResponse.success(fareService.getFares(keyword, routeId, busType, active, pageable), "Lấy danh sách bảng giá thành công");
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyAuthority('ADMIN', 'STAFF')")
    public ApiResponse<FareResponse> getFareById(@PathVariable UUID id) {
        return ApiResponse.success(fareService.getFareById(id), "Lấy thông tin bảng giá thành công");
    }

    @PostMapping
    @PreAuthorize("hasAuthority('ADMIN')")
    public ApiResponse<FareResponse> createFare(@Valid @RequestBody FareRequest request) {
        return ApiResponse.success(fareService.createFare(request), "Tạo bảng giá thành công");
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAuthority('ADMIN')")
    public ApiResponse<FareResponse> updateFare(@PathVariable UUID id, @Valid @RequestBody FareRequest request) {
        return ApiResponse.success(fareService.updateFare(id, request), "Cập nhật bảng giá thành công");
    }

    @PatchMapping("/{id}/status")
    @PreAuthorize("hasAuthority('ADMIN')")
    public ApiResponse<FareResponse> updateFareStatus(@PathVariable UUID id, @RequestParam boolean active) {
        return ApiResponse.success(fareService.updateFareStatus(id, active), "Cập nhật trạng thái bảng giá thành công");
    }

    @GetMapping("/suggest")
    @PreAuthorize("hasAnyAuthority('ADMIN', 'STAFF')")
    public ApiResponse<FareResponse> suggestFare(
            @RequestParam UUID routeId,
            @RequestParam BusType busType) {
        return ApiResponse.success(fareService.suggestFare(routeId, busType), "Lấy bảng giá gợi ý thành công");
    }
}
