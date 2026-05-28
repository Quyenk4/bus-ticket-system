package com.quyen.bus_ticket_be.service;

import com.quyen.bus_ticket_be.dto.response.CheckInPreviewResponse;
import com.quyen.bus_ticket_be.dto.response.CheckInResponse;
import com.quyen.bus_ticket_be.dto.response.TicketCheckInLogResponse;
import com.quyen.bus_ticket_be.entity.CheckInResult;
import org.springframework.data.domain.Page;
import java.time.LocalDateTime;

public interface CheckInService {
    CheckInPreviewResponse previewByQrPayload(String qrPayload);
    CheckInResponse confirmByQrPayload(String qrPayload);
    CheckInResponse confirmByTicketCode(String ticketCode);
    Page<TicketCheckInLogResponse> getLogs(int page, int size, String keyword, CheckInResult result,
                                           String ticketCode, LocalDateTime checkedDateFrom, LocalDateTime checkedDateTo);
}
