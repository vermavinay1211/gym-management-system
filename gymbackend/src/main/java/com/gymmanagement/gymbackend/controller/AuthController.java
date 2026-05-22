package com.gymmanagement.gymbackend.controller;

import com.gymmanagement.gymbackend.dto.LoginRequest;
import com.gymmanagement.gymbackend.dto.RegisterRequest;

import com.gymmanagement.gymbackend.service.AuthService;

import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin("*")
public class AuthController {

    @Autowired
    private AuthService authService;

    // REGISTER API
    @PostMapping("/register")
    public String register(
            @RequestBody RegisterRequest request
    ) {

        return authService.register(request);
    }

    // LOGIN API
    @PostMapping("/login")
    public String login(
            @RequestBody LoginRequest request
    ) {

        return authService.login(request);
    }
}