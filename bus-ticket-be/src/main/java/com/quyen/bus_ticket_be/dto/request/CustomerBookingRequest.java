package com.quyen.bus_ticket_be.dto.request;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.*;

import java.util.List;
import java.util.UUID;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CustomerBookingRequest {

    @NotNull(message = "Trip ID khong duoc de trong")
    private UUID tripId;

    @NotEmpty(message = "Danh sach ghe khong duoc de trong")
    private List<UUID> tripSeatIds;

    @NotBlank(message = "Ten khach hang khong duoc de trong")
    private String customerName;

    @NotBlank(message = "So dien thoai khong duoc de trong")
    private String customerPhone;

    @Email(message = "Email khong dung dinh dang")
    private String customerEmail;

    private String note;
}
