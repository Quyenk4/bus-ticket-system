package com.quyen.bus_ticket_be.dto.request;

import jakarta.validation.constraints.*;
import lombok.Data;

import java.math.BigDecimal;
import java.util.UUID;

@Data
public class RouteRequest {

    @NotBlank(message = "Mã tuyến đường không được để trống")
    @Pattern(regexp = "^[A-Z0-9-]+$", message = "Mã tuyến đường chỉ gồm chữ in hoa, số và dấu gạch ngang")
    @Size(max = 50, message = "Mã tuyến đường không vượt quá 50 ký tự")
    private String code;

    @NotBlank(message = "Tên tuyến đường không được để trống")
    private String name;

    @NotNull(message = "Trạm khởi hành không được để trống")
    private UUID departureStationId;

    @NotNull(message = "Trạm kết thúc không được để trống")
    private UUID arrivalStationId;

    @NotNull(message = "Khoảng cách không được để trống")
    @DecimalMin(value = "0.0", message = "Khoảng cách phải lớn hơn hoặc bằng 0")
    private BigDecimal distanceKm;

    @NotNull(message = "Thời gian ước tính không được để trống")
    @Min(value = 1, message = "Thời gian di chuyển ước tính phải lớn hơn 0")
    private Integer estimatedDurationMinutes;
}
