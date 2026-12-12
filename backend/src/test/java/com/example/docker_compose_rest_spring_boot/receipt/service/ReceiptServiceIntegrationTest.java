package com.example.docker_compose_rest_spring_boot.receipt.service;

import com.example.docker_compose_rest_spring_boot.receipt.dto.ReceiptItemRequest;
import com.example.docker_compose_rest_spring_boot.receipt.dto.ReceiptRequest;
import com.example.docker_compose_rest_spring_boot.receipt.dto.ReceiptResponse;
import com.example.docker_compose_rest_spring_boot.receipt.entity.Receipt;
import com.example.docker_compose_rest_spring_boot.receipt.entity.ReceiptItem;
import com.example.docker_compose_rest_spring_boot.receipt.repository.ReceiptRepository;
import com.example.docker_compose_rest_spring_boot.receipt.repository.ReceiptItemRepository;
import com.example.docker_compose_rest_spring_boot.user.entity.User;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.test.context.DynamicPropertyRegistry;
import org.springframework.test.context.DynamicPropertySource;
import org.testcontainers.postgresql.PostgreSQLContainer;
import org.testcontainers.junit.jupiter.Container;
import org.testcontainers.junit.jupiter.Testcontainers;

import java.time.LocalDate;
import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

@SpringBootTest
@Testcontainers
class ReceiptServiceIntegrationTest {

    @Container
    static final PostgreSQLContainer postgres = new PostgreSQLContainer("postgres:17")
            .withDatabaseName("household_test")
            .withUsername("test")
            .withPassword("test");

    @DynamicPropertySource
    static void configureDatabase(DynamicPropertyRegistry registry) {
        registry.add("spring.datasource.url", postgres::getJdbcUrl);
        registry.add("spring.datasource.username", postgres::getUsername);
        registry.add("spring.datasource.password", postgres::getPassword);
    }

    @Autowired
    private ReceiptService receiptService;

    @Autowired
    private ReceiptRepository receiptRepository;

    @Autowired
    private ReceiptItemRepository receiptItemRepository;

    @Autowired
    private JdbcTemplate jdbcTemplate;

    private Long createUser(String email) {
        return jdbcTemplate.queryForObject(
                """
                        INSERT INTO users (email, password, display_name)
                        VALUES (?, ?, ?)
                        RETURNING id
                        """,
                Long.class,
                email,
                "password",
                "テストユーザー");
    }

    private Long createCategory() {
        return jdbcTemplate.queryForObject(
                "SELECT id FROM categories WHERE name = ?",
                Long.class,
                "食費");
    }

    @Test
    void createReceipt_レシートと商品明細がDBに保存される() {

        // Arrange
        Long userId = createUser("service-integration-test@example.com");
        Long categoryId = createCategory();

        ReceiptRequest request = new ReceiptRequest();
        request.setCategoryId(categoryId);
        request.setPurchaseDate(LocalDate.of(2026, 12, 12));
        request.setStoreName("結合テストスーパー");
        request.setTotalAmount(1500);
        request.setMemo("結合テスト");

        ReceiptItemRequest item1 = new ReceiptItemRequest();
        item1.setItemName("りんご");
        item1.setQuantity(2);
        item1.setUnitPrice(300);

        ReceiptItemRequest item2 = new ReceiptItemRequest();
        item2.setItemName("牛乳");
        item2.setQuantity(1);
        item2.setUnitPrice(900);

        request.setItems(List.of(item1, item2));

        // Act
        Receipt savedReceipt = receiptService.createReceipt(userId, request);

        // Assert：レシート本体
        assertNotNull(savedReceipt.getId());

        Receipt receiptFromDb = receiptRepository
                .findReceiptByIdAndUserId(
                        savedReceipt.getId(),
                        userId)
                .orElseThrow();

        assertEquals(userId, receiptFromDb.getUserId());
        assertEquals(categoryId, receiptFromDb.getCategoryId());
        assertEquals(
                LocalDate.of(2026, 12, 12),
                receiptFromDb.getPurchaseDate());
        assertEquals("結合テストスーパー",
                receiptFromDb.getStoreName());
        assertEquals(1500,
                receiptFromDb.getTotalAmount());
        assertEquals("結合テスト",
                receiptFromDb.getMemo());

        // Assert：商品明細
        List<ReceiptItem> items = receiptItemRepository.findByReceiptId(
                savedReceipt.getId());

        assertEquals(2, items.size());

        assertTrue(items.stream()
                .anyMatch(item -> item.getItemName().equals("りんご")
                        && item.getQuantity() == 2
                        && item.getUnitPrice() == 300));

        assertTrue(items.stream()
                .anyMatch(item -> item.getItemName().equals("牛乳")
                        && item.getQuantity() == 1
                        && item.getUnitPrice() == 900));

        // 明細がレシート本体と紐付いていること
        assertTrue(items.stream()
                .allMatch(item -> item.getReceiptId().equals(
                        savedReceipt.getId())));
    }
}