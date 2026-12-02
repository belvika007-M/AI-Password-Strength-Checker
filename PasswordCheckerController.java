package com.example.password_checker;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class PasswordCheckerController {

    @GetMapping("/api/status")
    public String checkStatus() {
        return "AI Password Strength Checker Backend is Running Successfully!";
    }
}