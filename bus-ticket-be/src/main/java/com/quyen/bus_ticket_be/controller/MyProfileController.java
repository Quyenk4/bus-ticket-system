package com.quyen.bus_ticket_be.controller;

import com.quyen.bus_ticket_be.dto.ApiResponse;
import com.quyen.bus_ticket_be.dto.request.ChangePasswordRequest;
import com.quyen.bus_ticket_be.dto.request.UpdateMyProfileRequest;
import com.quyen.bus_ticket_be.dto.response.MyProfileResponse;
import com.quyen.bus_ticket_be.service.MyProfileService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/me")
@RequiredArgsConstructor
@PreAuthorize("isAuthenticated()")
public class MyProfileController {

    private final MyProfileService myProfileService;

    @GetMapping("/profile")
    public ApiResponse<MyProfileResponse> getMyProfile() {
        MyProfileResponse response = myProfileService.getMyProfile();
        return ApiResponse.success(response, "Lấy thông tin hồ sơ cá nhân thành công");
    }

    @PutMapping("/profile")
    public ApiResponse<MyProfileResponse> updateMyProfile(@Valid @RequestBody UpdateMyProfileRequest request) {
        MyProfileResponse response = myProfileService.updateMyProfile(request);
        return ApiResponse.success(response, "Cập nhật hồ sơ cá nhân thành công");
    }

    @PatchMapping("/change-password")
    public ApiResponse<Void> changePassword(@Valid @RequestBody ChangePasswordRequest request) {
        myProfileService.changePassword(request);
        return ApiResponse.success(null, "Thay đổi mật khẩu thành công");
    }
}
