package com.example.docker_compose_rest_spring_boot.user.controller;

import com.example.docker_compose_rest_spring_boot.user.dto.UserResponse;
import com.example.docker_compose_rest_spring_boot.user.entity.CustomUserDetails;

import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.docker_compose_rest_spring_boot.user.dto.UserRequest;
import com.example.docker_compose_rest_spring_boot.user.service.UserService;

@RestController
@RequestMapping("/api/users")
public class UserController {
    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping("/me")
    public UserResponse getCurrentUser(
            @AuthenticationPrincipal CustomUserDetails userDetails) {

        return new UserResponse(
                userDetails.getId(),
                userDetails.getUsername(),
                userDetails.getDisplayName());
    }

    @PostMapping("/register")
    public UserResponse register(@RequestBody UserRequest request) {
        return userService.createUser(request);
    }
}
