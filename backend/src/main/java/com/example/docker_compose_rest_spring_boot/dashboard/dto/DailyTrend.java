package com.example.docker_compose_rest_spring_boot.dashboard.dto;

import java.util.Map;

public record DailyTrend(
        Integer day,
        Long total,
        Map<String, Long> categoryTotals) {
}
