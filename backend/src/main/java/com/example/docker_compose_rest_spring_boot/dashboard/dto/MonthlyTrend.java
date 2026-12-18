package com.example.docker_compose_rest_spring_boot.dashboard.dto;

import java.util.Map;

public record MonthlyTrend(
        String month,
        Long total,
        Map<String, Long> categoryTotals) {
}
