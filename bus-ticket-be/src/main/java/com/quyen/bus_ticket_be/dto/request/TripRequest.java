package com.quyen.bus_ticket_be.dto.request;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class TripRequest {

    @NotBlank(message = "Mã chuyến xe không được để trống")
    private String code;

    @NotNull(message = "Tuyến đường không được để trống")
    private UUID routeId;

    @NotNull(message = "Xe khách không được để trống")
    private UUID busId;

    @NotNull(message = "Tài xế không được để trống")
    private UUID driverId;

    @NotNull(message = "Thời gian khởi hành không được để trống")
    private LocalDateTime departureTime;

    @NotNull(message = "Thời gian kết thúc không được để trống")
    private LocalDateTime estimatedArrivalTime;

    @NotNull(message = "Giá vé không được để trống")
    @Min(value = 0, message = "Giá vé phải lớn hơn hoặc bằng 0")
    private Long ticketPrice;
}
