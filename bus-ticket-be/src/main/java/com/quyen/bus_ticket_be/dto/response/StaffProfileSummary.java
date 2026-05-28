package com.quyen.bus_ticket_be.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class StaffProfileSummary {
    private UUID staffProfileId;
    private String staffCode;
    private String fullName;
    private String phone;
    private String email;
    private String position;
    private String positionLabel;
    private boolean active;
}
