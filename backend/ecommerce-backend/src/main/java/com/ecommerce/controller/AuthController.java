package com.ecommerce.controller;

import com.ecommerce.service.impl.AuthServiceImpl;
import lombok.RequiredArgsConstructor;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthServiceImpl authService;

    @PostMapping("/register")
    public ResponseEntity<Map<String, Object>> register(@RequestBody Map<String, String> body) {
        Map<String, Object> result = authService.register(
            body.get("firstName"),
            body.get("lastName"),
            body.get("email"),
            body.get("password"),
            body.get("phone")
        );
        return ResponseEntity.status(HttpStatus.CREATED).body(result);
    }

    @PostMapping("/login")
    public ResponseEntity<Map<String, Object>> login(@RequestBody Map<String, String> body) {
        Map<String, Object> result = authService.login(
            body.get("email"),
            body.get("password")
        );
        return ResponseEntity.ok(result);
    }
}
