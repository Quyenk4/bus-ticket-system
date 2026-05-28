package com.quyen.bus_ticket_be.controller;

import com.quyen.bus_ticket_be.dto.ApiResponse;
import com.quyen.bus_ticket_be.dto.request.UserCreateRequest;
import com.quyen.bus_ticket_be.dto.request.UserUpdateRequest;
import com.quyen.bus_ticket_be.dto.response.*;
import com.quyen.bus_ticket_be.service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    /**
     * GET /api/v1/users
     * List all users with optional filters.
     */
    @GetMapping
    @PreAuthorize("hasAuthority('ADMIN')")
    public ApiResponse<Page<UserResponse>> getAll(
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) String role,
            @RequestParam(required = false) Boolean active,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size
    ) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("createdAt").descending());
        Page<UserResponse> result = userService.getAll(keyword, role, active, pageable);
        return ApiResponse.success(result, "Danh sách người dùng");
    }

    /**
     * GET /api/v1/users/available-drivers
     * List driver profiles not yet linked to any user account.
     * Must come BEFORE /{id} to avoid routing conflict.
     */
    @GetMapping("/available-drivers")
    @PreAuthorize("hasAuthority('ADMIN')")
    public ApiResponse<List<AvailableDriverResponse>> getAvailableDrivers() {
        return ApiResponse.success(userService.getAvailableDrivers(), "Danh sách tài xế khả dụng");
    }

    /**
     * GET /api/v1/users/{id}
     */
    @GetMapping("/{id}")
    @PreAuthorize("hasAuthority('ADMIN')")
    public ApiResponse<UserDetailResponse> getById(@PathVariable UUID id) {
        return ApiResponse.success(userService.getById(id), "Chi tiết người dùng");
    }

    /**
     * POST /api/v1/users
     */
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    @PreAuthorize("hasAuthority('ADMIN')")
    public ApiResponse<UserResponse> create(@Valid @RequestBody UserCreateRequest request) {
        return ApiResponse.success(userService.create(request), "Tạo người dùng thành công");
    }

    /**
     * PUT /api/v1/users/{id}
     */
    @PutMapping("/{id}")
    @PreAuthorize("hasAuthority('ADMIN')")
    public ApiResponse<UserResponse> update(
            @PathVariable UUID id,
            @Valid @RequestBody UserUpdateRequest request
    ) {
        return ApiResponse.success(userService.update(id, request), "Cập nhật người dùng thành công");
    }

    /**
     * PATCH /api/v1/users/{id}/status
     */
    @PatchMapping("/{id}/status")
    @PreAuthorize("hasAuthority('ADMIN')")
    public ApiResponse<UserStatusResponse> updateStatus(
            @PathVariable UUID id,
            @RequestParam boolean active
    ) {
        return ApiResponse.success(userService.updateStatus(id, active), "Cập nhật trạng thái thành công");
    }

    /**
     * PATCH /api/v1/users/{id}/reset-password
     */
    @PatchMapping("/{id}/reset-password")
    @PreAuthorize("hasAuthority('ADMIN')")
    public ApiResponse<ResetPasswordResponse> resetPassword(@PathVariable UUID id) {
        return ApiResponse.success(userService.resetPassword(id), "Đặt lại mật khẩu thành công");
    }

    /**
     * PATCH /api/v1/users/{id}/role
     */
    @PatchMapping("/{id}/role")
    @PreAuthorize("hasAuthority('ADMIN')")
    public ApiResponse<ChangeRoleResponse> changeRole(
            @PathVariable UUID id,
            @RequestParam String role,
            @RequestParam(required = false) UUID driverId
    ) {
        return ApiResponse.success(userService.changeRole(id, role, driverId), "Đổi vai trò thành công");
    }

    /**
     * GET /api/v1/users/{id}/booking-history
     */
    @GetMapping("/{id}/booking-history")
    @PreAuthorize("hasAuthority('ADMIN')")
    public ApiResponse<List<BookingHistoryResponse>> getBookingHistory(@PathVariable UUID id) {
        return ApiResponse.success(userService.getBookingHistory(id), "Lịch sử đặt vé của người dùng");
    }
}
