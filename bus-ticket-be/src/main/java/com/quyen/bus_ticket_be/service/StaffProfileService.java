package com.quyen.bus_ticket_be.service;

import com.quyen.bus_ticket_be.dto.request.StaffProfileRequest;
import com.quyen.bus_ticket_be.dto.response.StaffProfileResponse;
import com.quyen.bus_ticket_be.entity.StaffPosition;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.UUID;

public interface StaffProfileService {
    Page<StaffProfileResponse> getStaffProfiles(String keyword, StaffPosition position, Boolean active, Pageable pageable);
    
    StaffProfileResponse getStaffProfileById(UUID id);
    
    StaffProfileResponse createStaffProfile(StaffProfileRequest request);
    
    StaffProfileResponse updateStaffProfile(UUID id, StaffProfileRequest request);
    
    StaffProfileResponse updateStaffProfileStatus(UUID id, boolean active);
    
    void deleteStaffProfile(UUID id);
    
    StaffProfileResponse linkUser(UUID staffProfileId, UUID userId);
    
    StaffProfileResponse unlinkUser(UUID staffProfileId);
}
