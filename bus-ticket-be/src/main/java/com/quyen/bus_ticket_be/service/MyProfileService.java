package com.quyen.bus_ticket_be.service;

import com.quyen.bus_ticket_be.dto.request.ChangePasswordRequest;
import com.quyen.bus_ticket_be.dto.request.UpdateMyProfileRequest;
import com.quyen.bus_ticket_be.dto.response.MyProfileResponse;

public interface MyProfileService {
    MyProfileResponse getMyProfile();
    MyProfileResponse updateMyProfile(UpdateMyProfileRequest request);
    void changePassword(ChangePasswordRequest request);
}
