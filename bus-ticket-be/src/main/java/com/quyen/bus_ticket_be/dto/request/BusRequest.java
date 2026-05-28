package com.quyen.bus_ticket_be.dto.request;

import com.quyen.bus_ticket_be.entity.BusType;
import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class BusRequest {

    @NotBlank(message = "Mã xe không được để trống")
    @Pattern(regexp = "^[A-Z0-9-]+$", message = "Mã xe khách chỉ gồm chữ in hoa, số và dấu gạch ngang")
    @Size(max = 50, message = "Mã xe không được vượt quá 50 ký tự")
    private String code;

    @NotBlank(message = "Tên xe không được để trống")
    @Size(max = 100, message = "Tên xe không được vượt quá 100 ký tự")
    private String name;

    @NotBlank(message = "Biển số xe không được để trống")
    @Size(max = 20, message = "Biển số xe không được vượt quá 20 ký tự")
    private String licensePlate;

    @NotNull(message = "Loại xe không được để trống")
    private BusType busType;

}
