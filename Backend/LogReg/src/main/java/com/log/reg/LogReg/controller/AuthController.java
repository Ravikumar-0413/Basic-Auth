 package com.log.reg.LogReg.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.log.reg.LogReg.dto.AuthRequest;
import com.log.reg.LogReg.dto.AuthResponse;
import com.log.reg.LogReg.service.UserService;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin // allow frontend access
public class AuthController {

    private final UserService userService;

    public AuthController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(@RequestBody AuthRequest request) {

        userService.register(
                request.getUsername(),
                request.getEmail(),
                request.getPassword()
        );

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(new AuthResponse(true, "User Registered Successfully"));
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@RequestBody AuthRequest request) {

        userService.login(
                request.getEmail(),
                request.getPassword()
        );

        return ResponseEntity
                .status(HttpStatus.OK)
                .body(new AuthResponse(true, "Login Successful"));
    }
}