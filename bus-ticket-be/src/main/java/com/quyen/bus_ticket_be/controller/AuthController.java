package com.quyen.bus_ticket_be.controller;

import com.quyen.bus_ticket_be.dto.ApiResponse;
import com.quyen.bus_ticket_be.dto.request.LoginRequest;
import com.quyen.bus_ticket_be.dto.request.RegisterRequest;
import com.quyen.bus_ticket_be.dto.response.AuthResponse;
import com.quyen.bus_ticket_be.dto.response.UserResponse;
import com.quyen.bus_ticket_be.service.AuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/register")
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<UserResponse> register(@Valid @RequestBody RegisterRequest request) {
        UserResponse response = authService.register(request);
        return ApiResponse.success(response, "User registered successfully");
    }

    @PostMapping("/login")
    public ApiResponse<AuthResponse> login(@Valid @RequestBody LoginRequest request) {
        AuthResponse response = authService.login(request);
        return ApiResponse.success(response, "Login successful");
    }

    @GetMapping("/me")
    public ApiResponse<UserResponse> me() {
        UserResponse response = authService.getCurrentUser();
        return ApiResponse.success(response, "Current user retrieved successfully");
    }
}
