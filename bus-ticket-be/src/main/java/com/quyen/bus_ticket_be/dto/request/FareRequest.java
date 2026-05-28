package com.quyen.bus_ticket_be.dto.request;

import com.quyen.bus_ticket_be.entity.BusType;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class FareRequest {

    @NotBlank(message = "Mã bảng giá không được để trống")
    private String code;

    @NotNull(message = "Tuyến đường không được để trống")
    private UUID routeId;

    @NotNull(message = "Loại xe không được để trống")
    private BusType busType;

    @NotNull(message = "Giá vé không được để trống")
    @Min(value = 0, message = "Giá vé phải lớn hơn hoặc bằng 0")
    private BigDecimal price;

    private String currency;
}
