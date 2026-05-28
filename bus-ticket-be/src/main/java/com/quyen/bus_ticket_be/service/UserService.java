package com.quyen.bus_ticket_be.service;

import com.quyen.bus_ticket_be.dto.request.UserCreateRequest;
import com.quyen.bus_ticket_be.dto.request.UserUpdateRequest;
import com.quyen.bus_ticket_be.dto.response.*;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;
import java.util.UUID;

public interface UserService {
    Page<UserResponse> getAll(String keyword, String role, Boolean active, Pageable pageable);
    UserDetailResponse getById(UUID id);
    UserResponse create(UserCreateRequest request);
    UserResponse update(UUID id, UserUpdateRequest request);
    UserStatusResponse updateStatus(UUID id, boolean active);
    ResetPasswordResponse resetPassword(UUID id);
    ChangeRoleResponse changeRole(UUID id, String newRole, UUID driverId);
    List<BookingHistoryResponse> getBookingHistory(UUID id);
    List<AvailableDriverResponse> getAvailableDrivers();
}
