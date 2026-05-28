package com.quyen.bus_ticket_be.controller;

import com.quyen.bus_ticket_be.dto.ApiResponse;
import com.quyen.bus_ticket_be.dto.request.CheckInConfirmCodeRequest;
import com.quyen.bus_ticket_be.dto.request.CheckInConfirmRequest;
import com.quyen.bus_ticket_be.dto.request.CheckInPreviewRequest;
import com.quyen.bus_ticket_be.dto.response.CheckInPreviewResponse;
import com.quyen.bus_ticket_be.dto.response.CheckInResponse;
import com.quyen.bus_ticket_be.dto.response.TicketCheckInLogResponse;
import com.quyen.bus_ticket_be.entity.CheckInResult;
import com.quyen.bus_ticket_be.service.CheckInService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDateTime;

@RestController
@RequestMapping("/api/v1/check-in")
@RequiredArgsConstructor
public class CheckInController {

    private final CheckInService checkInService;

    @PostMapping("/preview")
    @PreAuthorize("hasAnyAuthority('ADMIN', 'STAFF', 'DRIVER')")
    public ApiResponse<CheckInPreviewResponse> previewTicketByQrPayload(@Valid @RequestBody CheckInPreviewRequest request) {
        CheckInPreviewResponse response = checkInService.previewByQrPayload(request.getQrPayload());
        return ApiResponse.<CheckInPreviewResponse>builder()
                .status("success")
                .message("Đọc thông tin quét vé QR thành công")
                .data(response)
                .build();
    }

    @PostMapping("/confirm")
    @PreAuthorize("hasAnyAuthority('ADMIN', 'STAFF', 'DRIVER')")
    public ApiResponse<CheckInResponse> confirmCheckInByQrPayload(@Valid @RequestBody CheckInConfirmRequest request) {
        CheckInResponse response = checkInService.confirmByQrPayload(request.getQrPayload());
        return ApiResponse.<CheckInResponse>builder()
                .status("success")
                .message("Xác nhận soát vé qua mã QR thành công")
                .data(response)
                .build();
    }

    @PostMapping("/confirm-code")
    @PreAuthorize("hasAnyAuthority('ADMIN', 'STAFF', 'DRIVER')")
    public ApiResponse<CheckInResponse> confirmCheckInByTicketCode(@Valid @RequestBody CheckInConfirmCodeRequest request) {
        CheckInResponse response = checkInService.confirmByTicketCode(request.getTicketCode());
        return ApiResponse.<CheckInResponse>builder()
                .status("success")
                .message("Xác nhận soát vé qua mã thủ công thành công")
                .data(response)
                .build();
    }

    @GetMapping("/logs")
    @PreAuthorize("hasAnyAuthority('ADMIN', 'STAFF')")
    public ApiResponse<Page<TicketCheckInLogResponse>> getCheckInLogs(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) CheckInResult result,
            @RequestParam(required = false) String ticketCode,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime checkedDateFrom,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime checkedDateTo
    ) {
        Page<TicketCheckInLogResponse> logs = checkInService.getLogs(
                page, size, keyword, result, ticketCode, checkedDateFrom, checkedDateTo);
        return ApiResponse.<Page<TicketCheckInLogResponse>>builder()
                .status("success")
                .message("Lấy lịch sử soát vé thành công")
                .data(logs)
                .build();
    }
}
