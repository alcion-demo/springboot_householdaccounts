
package com.example.docker_compose_rest_spring_boot.receipt.repository;

import com.example.docker_compose_rest_spring_boot.receipt.entity.Receipt;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface ReceiptRepository extends JpaRepository<Receipt, Long> {

    List<Receipt> findByUserId(Long userId);

    Optional<Receipt> findReceiptByIdAndUserId(Long id, Long userId);

    // 月間のレシート件数
    long countByUserIdAndPurchaseDateBetween(
            Long userId,
            LocalDate startDate,
            LocalDate endDate);

    // 月間支出合計
    @Query("""
            SELECT COALESCE(SUM(r.totalAmount), 0)
            FROM Receipt r
            WHERE r.userId = :userId
              AND r.purchaseDate BETWEEN :startDate AND :endDate
            """)
    Long sumMonthlyExpense(
            @Param("userId") Long userId,
            @Param("startDate") LocalDate startDate,
            @Param("endDate") LocalDate endDate);

    // 日付・カテゴリ別の支出集計
    @Query(value = """
            SELECT
                r.purchase_date,
                c.id,
                c.name,
                SUM(r.total_amount)
            FROM receipts r
            JOIN categories c ON c.id = r.category_id
            WHERE r.user_id = :userId
              AND r.purchase_date BETWEEN :startDate AND :endDate
            GROUP BY r.purchase_date, c.id, c.name
            ORDER BY r.purchase_date
            """, nativeQuery = true)
    List<Object[]> findExpenseBreakdownByDateRange(
            @Param("userId") Long userId,
            @Param("startDate") LocalDate startDate,
            @Param("endDate") LocalDate endDate);
}
