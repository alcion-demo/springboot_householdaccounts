package com.example.docker_compose_rest_spring_boot.dashboard.dto;

import java.util.List;

public record DashboardResponse(
        String month,
        Long total,
        Long receiptCount,
        List<CategoryTotal> categoryTotals,
        List<MonthlyTrend> monthlyTrends,
        List<DailyTrend> dailyTrends) {
    public record CategoryTotal(
            Long categoryId,
            String category,
            Long amount) {
    }
}
