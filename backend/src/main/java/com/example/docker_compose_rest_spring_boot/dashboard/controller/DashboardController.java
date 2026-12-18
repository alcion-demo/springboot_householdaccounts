package com.example.docker_compose_rest_spring_boot.dashboard.controller;

import java.time.YearMonth;

import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.docker_compose_rest_spring_boot.dashboard.dto.DashboardResponse;
import com.example.docker_compose_rest_spring_boot.dashboard.service.DashboardService;
import com.example.docker_compose_rest_spring_boot.user.entity.CustomUserDetails;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/dashboard")
@RequiredArgsConstructor
public class DashboardController {

    private final DashboardService dashboardService;

    @GetMapping
    public DashboardResponse getDashboard(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @RequestParam(required = false) @DateTimeFormat(pattern = "yyyy-MM") YearMonth month) {

        YearMonth targetMonth = month != null
                ? month
                : YearMonth.now();

        return dashboardService.getDashboard(
                userDetails.getId(),
                targetMonth);
    }
}
