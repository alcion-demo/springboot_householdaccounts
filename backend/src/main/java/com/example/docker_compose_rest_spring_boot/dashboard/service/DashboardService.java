package com.example.docker_compose_rest_spring_boot.dashboard.service;

import java.time.LocalDate;
import java.time.YearMonth;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.TreeMap;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.docker_compose_rest_spring_boot.dashboard.dto.DailyTrend;
import com.example.docker_compose_rest_spring_boot.dashboard.dto.DashboardResponse;
import com.example.docker_compose_rest_spring_boot.dashboard.dto.MonthlyTrend;
import com.example.docker_compose_rest_spring_boot.receipt.repository.ReceiptRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class DashboardService {

    private final ReceiptRepository receiptRepository;

    private static final DateTimeFormatter MONTH_FORMAT = DateTimeFormatter.ofPattern("yyyy-MM");

    public DashboardResponse getDashboard(Long userId, YearMonth targetMonth) {

        YearMonth startMonth = targetMonth.minusMonths(5);

        LocalDate startDate = startMonth.atDay(1);
        LocalDate endDate = targetMonth.atEndOfMonth();

        Long total = receiptRepository.sumMonthlyExpense(
                userId,
                targetMonth.atDay(1),
                targetMonth.atEndOfMonth());

        Long receiptCount = receiptRepository.countByUserIdAndPurchaseDateBetween(
                userId,
                targetMonth.atDay(1),
                targetMonth.atEndOfMonth());

        List<Object[]> rows = receiptRepository.findExpenseBreakdownByDateRange(
                userId,
                startDate,
                endDate);

        Map<Long, Map<String, Long>> categoryTotals = new LinkedHashMap<>();
        Map<String, Map<String, Long>> monthlyCategoryTotals = new LinkedHashMap<>();
        Map<Integer, Map<String, Long>> dailyCategoryTotals = new TreeMap<>();

        Map<Long, String> categoryNames = new LinkedHashMap<>();

        for (Object[] row : rows) {

            LocalDate date = (LocalDate) row[0];
            Long categoryId = ((Number) row[1]).longValue();
            String categoryName = (String) row[2];
            Long amount = ((Number) row[3]).longValue();

            categoryNames.put(categoryId, categoryName);

            String monthKey = date.format(MONTH_FORMAT);

            monthlyCategoryTotals
                    .computeIfAbsent(monthKey, key -> new LinkedHashMap<>())
                    .merge(categoryName, amount, Long::sum);

            if (YearMonth.from(date).equals(targetMonth)) {
                categoryTotals
                        .computeIfAbsent(categoryId, key -> new LinkedHashMap<>())
                        .merge(categoryName, amount, Long::sum);

                dailyCategoryTotals
                        .computeIfAbsent(date.getDayOfMonth(), key -> new LinkedHashMap<>())
                        .merge(categoryName, amount, Long::sum);
            }
        }

        List<DashboardResponse.CategoryTotal> categories = new ArrayList<>();

        for (Map.Entry<Long, Map<String, Long>> entry : categoryTotals.entrySet()) {
            String name = categoryNames.get(entry.getKey());
            Long amount = entry.getValue().values()
                    .stream()
                    .mapToLong(Long::longValue)
                    .sum();

            categories.add(new DashboardResponse.CategoryTotal(
                    entry.getKey(),
                    name,
                    amount));
        }

        List<MonthlyTrend> monthlyTrends = new ArrayList<>();

        for (int i = 0; i < 6; i++) {
            YearMonth month = startMonth.plusMonths(i);
            String key = month.format(MONTH_FORMAT);

            Map<String, Long> amounts = monthlyCategoryTotals.getOrDefault(
                    key, new LinkedHashMap<>());

            Long monthlyTotal = amounts.values()
                    .stream()
                    .mapToLong(Long::longValue)
                    .sum();

            monthlyTrends.add(new MonthlyTrend(
                    key,
                    monthlyTotal,
                    amounts));
        }

        List<DailyTrend> dailyTrends = new ArrayList<>();

        for (int day = 1; day <= targetMonth.lengthOfMonth(); day++) {
            Map<String, Long> amounts = dailyCategoryTotals.getOrDefault(
                    day, new LinkedHashMap<>());

            Long dailyTotal = amounts.values()
                    .stream()
                    .mapToLong(Long::longValue)
                    .sum();

            dailyTrends.add(new DailyTrend(
                    day,
                    dailyTotal,
                    amounts));
        }

        return new DashboardResponse(
                targetMonth.format(MONTH_FORMAT),
                total,
                receiptCount,
                categories,
                monthlyTrends,
                dailyTrends);
    }
}
