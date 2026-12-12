package com.example.docker_compose_rest_spring_boot.receipt.repository;

import com.example.docker_compose_rest_spring_boot.receipt.entity.Receipt;
import com.example.docker_compose_rest_spring_boot.user.entity.User;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.DynamicPropertyRegistry;
import org.springframework.test.context.DynamicPropertySource;
import org.testcontainers.postgresql.PostgreSQLContainer;
import org.junit.jupiter.api.BeforeAll;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
class ReceiptRepositoryTest {

    static final PostgreSQLContainer postgres = new PostgreSQLContainer("postgres:17")
            .withDatabaseName("household_test")
            .withUsername("test")
            .withPassword("test");

    @BeforeAll
    static void startContainer() {
        postgres.start();
    }

    @Autowired
    private ReceiptRepository receiptRepository;

    @Autowired
    private org.springframework.jdbc.core.JdbcTemplate jdbcTemplate;

    private Long createUser(String email) {
        String uniqueEmail = System.nanoTime() + "-" + email;

        return jdbcTemplate.queryForObject(
                """
                        INSERT INTO users (email, password, display_name)
                        VALUES (?, ?, ?)
                        RETURNING id
                        """,
                Long.class,
                uniqueEmail,
                "password",
                "テストユーザー");
    }

    private Long createCategory() {
        return jdbcTemplate.queryForObject(
                "SELECT id FROM categories WHERE name = ?",
                Long.class,
                "食費");
    }

    private Receipt createReceipt(Long userId, Long categoryId,
            String storeName) {
        Receipt receipt = new Receipt();
        receipt.setUserId(userId);
        receipt.setCategoryId(categoryId);
        receipt.setPurchaseDate(LocalDate.of(2026, 12, 12));
        receipt.setStoreName(storeName);
        receipt.setTotalAmount(1000);
        receipt.setMemo("テスト");

        return receiptRepository.saveAndFlush(receipt);
    }

    @Test
    void findByUserId_returnsOnlyUsersReceipts() {

        Long userId1 = createUser("receipt-test1@example.com");
        Long userId2 = createUser("receipt-test2@example.com");

        Long categoryId = createCategory();

        createReceipt(userId1, categoryId, "スーパーA");
        createReceipt(userId1, categoryId, "スーパーB");
        createReceipt(userId2, categoryId, "スーパーC");

        List<Receipt> result = receiptRepository.findByUserId(userId1);

        assertEquals(2, result.size());

        assertTrue(result.stream()
                .allMatch(receipt -> receipt.getUserId().equals(userId1)));
    }

    @Test
    void findReceiptByIdAndUserId_returnsReceiptWhenBothMatch() {

        Long userId = createUser("receipt-test3@example.com");
        Long categoryId = createCategory();

        Receipt receipt = createReceipt(userId, categoryId, "テストスーパー");

        Optional<Receipt> result = receiptRepository.findReceiptByIdAndUserId(
                receipt.getId(),
                userId);

        assertTrue(result.isPresent());
        assertEquals(receipt.getId(), result.get().getId());
        assertEquals(userId, result.get().getUserId());
    }

    @Test
    void findReceiptByIdAndUserId_returnsEmptyWhenUserDoesNotMatch() {

        Long ownerUserId = createUser("receipt-test4@example.com");

        Long anotherUserId = createUser("receipt-test5@example.com");

        Long categoryId = createCategory();

        Receipt receipt = createReceipt(ownerUserId, categoryId, "テストスーパー");

        Optional<Receipt> result = receiptRepository.findReceiptByIdAndUserId(
                receipt.getId(),
                anotherUserId);

        assertTrue(result.isEmpty());
    }

    @Test
    void save_savesReceiptSuccessfully() {

        // Arrange
        Long userId = createUser("receipt-save-test@example.com");
        Long categoryId = createCategory();

        Receipt receipt = new Receipt();
        receipt.setUserId(userId);
        receipt.setCategoryId(categoryId);
        receipt.setPurchaseDate(LocalDate.of(2026, 12, 12));
        receipt.setStoreName("登録テストスーパー");
        receipt.setTotalAmount(2500);
        receipt.setMemo("登録結合テスト");

        // Act
        Receipt savedReceipt = receiptRepository.saveAndFlush(receipt);

        // Assert
        assertNotNull(savedReceipt.getId());
        assertEquals(userId, savedReceipt.getUserId());
        assertEquals(categoryId, savedReceipt.getCategoryId());
        assertEquals(
                LocalDate.of(2026, 12, 12),
                savedReceipt.getPurchaseDate());
        assertEquals("登録テストスーパー", savedReceipt.getStoreName());
        assertEquals(2500, savedReceipt.getTotalAmount());
        assertEquals("登録結合テスト", savedReceipt.getMemo());
        assertNotNull(savedReceipt.getCreatedAt());
        assertNotNull(savedReceipt.getUpdatedAt());
    }
}