package com.example.docker_compose_rest_spring_boot.receipt.controller;

import com.example.docker_compose_rest_spring_boot.receipt.dto.ReceiptItemRequest;
import com.example.docker_compose_rest_spring_boot.receipt.dto.ReceiptRequest;
import com.example.docker_compose_rest_spring_boot.receipt.entity.Receipt;
import com.example.docker_compose_rest_spring_boot.receipt.entity.ReceiptItem;
import com.example.docker_compose_rest_spring_boot.receipt.repository.ReceiptRepository;
import com.example.docker_compose_rest_spring_boot.receipt.repository.ReceiptItemRepository;
import com.example.docker_compose_rest_spring_boot.user.entity.CustomUserDetails;
import com.example.docker_compose_rest_spring_boot.user.entity.User;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.datatype.jsr310.JavaTimeModule;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors;
import org.springframework.test.context.DynamicPropertyRegistry;
import org.springframework.test.context.DynamicPropertySource;
import org.springframework.test.web.servlet.MockMvc;

import org.testcontainers.junit.jupiter.Container;
import org.testcontainers.junit.jupiter.Testcontainers;
import org.testcontainers.postgresql.PostgreSQLContainer;

import java.time.LocalDate;
import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
@Testcontainers
class ReceiptControllerIntegrationTest {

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
    private MockMvc mockMvc;

    private final ObjectMapper objectMapper = new ObjectMapper().registerModule(new JavaTimeModule());

    @Autowired
    private ReceiptRepository receiptRepository;

    @Autowired
    private ReceiptItemRepository receiptItemRepository;

    @Autowired
    private JdbcTemplate jdbcTemplate;

    private Long userId;
    private Long categoryId;
    private CustomUserDetails userDetails;

    @BeforeEach
    void setUp() {

        userId = jdbcTemplate.queryForObject(
                """
                        INSERT INTO users (email, password, display_name)
                        VALUES (?, ?, ?)
                        RETURNING id
                        """,
                Long.class,
                "controller-test-" + System.nanoTime() + "@example.com",
                "password",
                "テストユーザー");

        categoryId = jdbcTemplate.queryForObject(
                "SELECT id FROM categories WHERE name = ?",
                Long.class,
                "食費");

        User user = new User();

        org.springframework.test.util.ReflectionTestUtils
                .setField(user, "id", userId);

        user.setEmail("controller-test@example.com");
        user.setPassword("password");
        user.setDisplayName("テストユーザー");

        userDetails = new CustomUserDetails(user);
    }

    private ReceiptRequest createRequest() {

        ReceiptRequest request = new ReceiptRequest();

        request.setCategoryId(categoryId);
        request.setPurchaseDate(LocalDate.of(2026, 12, 12));
        request.setStoreName("Controllerテストスーパー");
        request.setTotalAmount(1500);
        request.setMemo("Controllerテスト");

        ReceiptItemRequest item = new ReceiptItemRequest();

        item.setItemName("牛乳");
        item.setQuantity(2);
        item.setUnitPrice(750);

        request.setItems(List.of(item));

        return request;
    }

    private Long createReceipt() {

        ReceiptRequest request = createRequest();

        Receipt receipt = new Receipt();

        receipt.setUserId(userId);
        receipt.setCategoryId(request.getCategoryId());
        receipt.setPurchaseDate(request.getPurchaseDate());
        receipt.setStoreName(request.getStoreName());
        receipt.setTotalAmount(request.getTotalAmount());
        receipt.setMemo(request.getMemo());

        Receipt saved = receiptRepository.saveAndFlush(receipt);

        ReceiptItem item = new ReceiptItem();

        item.setReceiptId(saved.getId());
        item.setItemName("牛乳");
        item.setQuantity(2);
        item.setUnitPrice(750);

        receiptItemRepository.saveAndFlush(item);

        return saved.getId();
    }

    @Test
    void createReceipt_returns201() throws Exception {

        ReceiptRequest request = createRequest();

        mockMvc.perform(post("/api/receipts")
                .with(SecurityMockMvcRequestPostProcessors.user(userDetails))
                .with(SecurityMockMvcRequestPostProcessors.csrf())
                .contentType("application/json")
                .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.userId").value(userId))
                .andExpect(jsonPath("$.storeName")
                        .value("Controllerテストスーパー"))
                .andExpect(jsonPath("$.totalAmount").value(1500));

        assertEquals(1,
                receiptRepository.findByUserId(userId).size());
    }

    @Test
    void getAllReceipts_returns200() throws Exception {

        createReceipt();

        mockMvc.perform(get("/api/receipts")
                .with(SecurityMockMvcRequestPostProcessors.user(userDetails)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].storeName")
                        .value("Controllerテストスーパー"));
    }

    @Test
    void getReceiptById_returns200() throws Exception {

        Long receiptId = createReceipt();

        mockMvc.perform(get("/api/receipts/{id}", receiptId)
                .with(SecurityMockMvcRequestPostProcessors.user(userDetails)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(receiptId))
                .andExpect(jsonPath("$.storeName")
                        .value("Controllerテストスーパー"))
                .andExpect(jsonPath("$.items[0].itemName")
                        .value("牛乳"));
    }

    @Test
    void updateReceipt_returns200() throws Exception {

        Long receiptId = createReceipt();

        ReceiptRequest request = createRequest();

        request.setStoreName("更新後スーパー");
        request.setTotalAmount(2000);
        request.setMemo("更新後メモ");

        mockMvc.perform(put("/api/receipts/{id}", receiptId)
                .with(SecurityMockMvcRequestPostProcessors.user(userDetails))
                .with(SecurityMockMvcRequestPostProcessors.csrf())
                .contentType("application/json")
                .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.storeName")
                        .value("更新後スーパー"))
                .andExpect(jsonPath("$.totalAmount").value(2000));
    }

    @Test
    void deleteReceipt_returns204() throws Exception {

        Long receiptId = createReceipt();

        mockMvc.perform(delete("/api/receipts/{id}", receiptId)
                .with(SecurityMockMvcRequestPostProcessors.user(userDetails))
                .with(SecurityMockMvcRequestPostProcessors.csrf()))
                .andExpect(status().isNoContent());

        assertTrue(receiptRepository
                .findReceiptByIdAndUserId(receiptId, userId)
                .isEmpty());

        assertEquals(0,
                receiptItemRepository.findByReceiptId(receiptId).size());
    }
}