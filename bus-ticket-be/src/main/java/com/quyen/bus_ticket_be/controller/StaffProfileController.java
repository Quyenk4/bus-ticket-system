package com.quyen.bus_ticket_be.controller;

import com.quyen.bus_ticket_be.dto.ApiResponse;
import com.quyen.bus_ticket_be.dto.request.StaffProfileRequest;
import com.quyen.bus_ticket_be.dto.response.StaffProfileResponse;
import com.quyen.bus_ticket_be.entity.StaffPosition;
import com.quyen.bus_ticket_be.service.StaffProfileService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/v1/staff-profiles")
@RequiredArgsConstructor
public class StaffProfileController {

    private final StaffProfileService staffProfileService;

    @GetMapping
    @PreAuthorize("hasAnyAuthority('ADMIN', 'STAFF')")
    public ApiResponse<Page<StaffProfileResponse>> getStaffProfiles(
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) StaffPosition position,
            @RequestParam(required = false) Boolean active,
            @PageableDefault(size = 20) Pageable pageable) {
        Page<StaffProfileResponse> profiles = staffProfileService.getStaffProfiles(keyword, position, active, pageable);
        return ApiResponse.success(profiles, "Lấy danh sách hồ sơ nhân viên thành công");
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyAuthority('ADMIN', 'STAFF')")
    public ApiResponse<StaffProfileResponse> getStaffProfileById(@PathVariable UUID id) {
        StaffProfileResponse profile = staffProfileService.getStaffProfileById(id);
        return ApiResponse.success(profile, "Lấy thông tin chi tiết nhân viên thành công");
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    @PreAuthorize("hasAuthority('ADMIN')")
    public ApiResponse<StaffProfileResponse> createStaffProfile(@Valid @RequestBody StaffProfileRequest request) {
        StaffProfileResponse profile = staffProfileService.createStaffProfile(request);
        return ApiResponse.success(profile, "Tạo hồ sơ nhân viên thành công");
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAuthority('ADMIN')")
    public ApiResponse<StaffProfileResponse> updateStaffProfile(
            @PathVariable UUID id,
            @Valid @RequestBody StaffProfileRequest request) {
        StaffProfileResponse profile = staffProfileService.updateStaffProfile(id, request);
        return ApiResponse.success(profile, "Cập nhật hồ sơ nhân viên thành công");
    }

    @PatchMapping("/{id}/status")
    @PreAuthorize("hasAuthority('ADMIN')")
    public ApiResponse<StaffProfileResponse> updateStaffProfileStatus(
            @PathVariable UUID id,
            @RequestParam boolean active) {
        StaffProfileResponse profile = staffProfileService.updateStaffProfileStatus(id, active);
        return ApiResponse.success(profile, "Cập nhật trạng thái nhân viên thành công");
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAuthority('ADMIN')")
    public ApiResponse<Void> deleteStaffProfile(@PathVariable UUID id) {
        staffProfileService.deleteStaffProfile(id);
        return ApiResponse.success(null, "Xóa hồ sơ nhân viên thành công");
    }

    @PatchMapping("/{id}/link-user")
    @PreAuthorize("hasAuthority('ADMIN')")
    public ApiResponse<StaffProfileResponse> linkUser(
            @PathVariable UUID id,
            @RequestParam UUID userId) {
        StaffProfileResponse profile = staffProfileService.linkUser(id, userId);
        return ApiResponse.success(profile, "Liên kết tài khoản người dùng thành công");
    }

    @PatchMapping("/{id}/unlink-user")
    @PreAuthorize("hasAuthority('ADMIN')")
    public ApiResponse<StaffProfileResponse> unlinkUser(@PathVariable UUID id) {
        StaffProfileResponse profile = staffProfileService.unlinkUser(id);
        return ApiResponse.success(profile, "Hủy liên kết tài khoản người dùng thành công");
    }
}
