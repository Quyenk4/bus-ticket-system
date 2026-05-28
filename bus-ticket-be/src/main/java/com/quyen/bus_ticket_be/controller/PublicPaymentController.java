package com.quyen.bus_ticket_be.controller;

import com.quyen.bus_ticket_be.dto.ApiResponse;
import com.quyen.bus_ticket_be.dto.response.PaymentResponse;
import com.quyen.bus_ticket_be.service.PaymentService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/v1/public/payments")
@RequiredArgsConstructor
public class PublicPaymentController {

    private final PaymentService paymentService;

    @GetMapping("/vnpay/return")
    public ApiResponse<PaymentResponse> vnpayReturn(@RequestParam Map<String, String> params) {
        PaymentResponse response = paymentService.processVnpayReturn(params);
        return ApiResponse.<PaymentResponse>builder()
                .status("success")
                .message("Xử lý kết quả giao dịch VNPay thành công")
                .data(response)
                .build();
    }
}
