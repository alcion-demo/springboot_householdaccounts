package com.example.docker_compose_rest_spring_boot.receipt.repository;

import com.example.docker_compose_rest_spring_boot.receipt.entity.Receipt;
import com.example.docker_compose_rest_spring_boot.receipt.entity.ReceiptItem;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest
@Transactional
class ReceiptItemRepositoryTest {

    @Autowired
    private ReceiptItemRepository receiptItemRepository;

    @Autowired
    private ReceiptRepository receiptRepository;

    @Autowired
    private JdbcTemplate jdbcTemplate;

    private Long receiptId;
    private Long anotherReceiptId;

    @BeforeEach
    void setUp() {
        Long userId = jdbcTemplate.queryForObject(
                """
                        INSERT INTO users (email, password, display_name)
                        VALUES (?, ?, ?)
                        RETURNING id
                        """,
                Long.class,
                "receipt-item-test@example.com",
                "password",
                "テストユーザー");

        Long categoryId = jdbcTemplate.queryForObject(
                "SELECT id FROM categories WHERE name = ?",
                Long.class,
                "食費");

        Receipt receipt = createReceipt(userId, categoryId, "テスト店舗1");
        Receipt anotherReceipt = createReceipt(userId, categoryId, "テスト店舗2");

        receiptId = receipt.getId();
        anotherReceiptId = anotherReceipt.getId();
    }

    @Test
    void saveでレシート明細を保存できる() {
        ReceiptItem item = createReceiptItem(
                receiptId,
                "牛乳",
                2,
                200);

        ReceiptItem savedItem = receiptItemRepository.save(item);

        assertThat(savedItem.getId()).isNotNull();
        assertThat(savedItem.getReceiptId()).isEqualTo(receiptId);
        assertThat(savedItem.getItemName()).isEqualTo("牛乳");
        assertThat(savedItem.getQuantity()).isEqualTo(2);
        assertThat(savedItem.getUnitPrice()).isEqualTo(200);
        assertThat(savedItem.getCreatedAt()).isNotNull();
        assertThat(savedItem.getSubtotal()).isEqualTo(400);
    }

    @Test
    void findByReceiptIdで指定したレシートの明細だけ取得できる() {
        receiptItemRepository.save(
                createReceiptItem(receiptId, "牛乳", 2, 200));

        receiptItemRepository.save(
                createReceiptItem(receiptId, "パン", 1, 150));

        receiptItemRepository.save(
                createReceiptItem(anotherReceiptId, "コーヒー", 1, 300));

        List<ReceiptItem> items = receiptItemRepository.findByReceiptId(receiptId);

        assertThat(items).hasSize(2);
        assertThat(items)
                .extracting(ReceiptItem::getItemName)
                .containsExactlyInAnyOrder("牛乳", "パン");
    }

    @Test
    void 存在しないreceiptIdでは空リストが返る() {
        List<ReceiptItem> items = receiptItemRepository.findByReceiptId(-1L);

        assertThat(items).isEmpty();
    }

    private Receipt createReceipt(
            Long userId,
            Long categoryId,
            String storeName) {
        Receipt receipt = new Receipt();
        receipt.setUserId(userId);
        receipt.setCategoryId(categoryId);
        receipt.setPurchaseDate(LocalDate.now());
        receipt.setStoreName(storeName);
        receipt.setTotalAmount(1000);

        return receiptRepository.saveAndFlush(receipt);
    }

    private ReceiptItem createReceiptItem(
            Long receiptId,
            String itemName,
            Integer quantity,
            Integer unitPrice) {
        ReceiptItem item = new ReceiptItem();
        item.setReceiptId(receiptId);
        item.setItemName(itemName);
        item.setQuantity(quantity);
        item.setUnitPrice(unitPrice);

        return item;
    }
}