package com.example.docker_compose_rest_spring_boot.receipt.service;

import com.example.docker_compose_rest_spring_boot.receipt.repository.ReceiptRepository;
import com.example.docker_compose_rest_spring_boot.receipt.service.ReceiptService;
import com.example.docker_compose_rest_spring_boot.receipt.dto.ReceiptRequest;
import com.example.docker_compose_rest_spring_boot.receipt.dto.ReceiptResponse;
import com.example.docker_compose_rest_spring_boot.receipt.entity.Receipt;
import com.example.docker_compose_rest_spring_boot.receipt.entity.ReceiptItem;
import com.example.docker_compose_rest_spring_boot.receipt.repository.ReceiptItemRepository;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.request;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import com.example.docker_compose_rest_spring_boot.receipt.dto.ReceiptResponse;

import java.time.LocalDate;
import java.util.List;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.verify;

import com.example.docker_compose_rest_spring_boot.receipt.entity.Receipt;
import static org.mockito.Mockito.when;
import static org.junit.jupiter.api.Assertions.assertEquals;

import org.springframework.http.HttpStatus;
import org.springframework.test.util.ReflectionTestUtils;
import org.springframework.web.server.ResponseStatusException;

import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;
import java.util.Optional;

@ExtendWith(MockitoExtension.class)
class ReceiptServiceTest {

    @Mock
    private ReceiptRepository receiptRepository;

    @Mock
    private ReceiptItemRepository receiptItemRepository;

    @InjectMocks
    private ReceiptService receiptService;

    @Test
    void getAllReceipts_whenNoReceipts_returnsEmptyList() {
        // Arrange：ユーザーIDを準備
        Long userId = 1L;

        // Act：サービスのメソッドを呼び出す
        List<ReceiptResponse> result = receiptService.getAllReceipts(userId);

        // Assert：結果が空であることを確認
        assertEquals(0, result.size());

        // Repositoryが指定したユーザーIDで呼ばれたことを確認
        verify(receiptRepository).findByUserId(userId);
    }

    @Test
    void getAllReceipts_whenReceiptExists_returnsReceiptResponse() {

        Long userId = 1L;

        Receipt receipt = new Receipt();
        org.springframework.test.util.ReflectionTestUtils.setField(receipt, "id", 10L);
        receipt.setUserId(userId);
        receipt.setCategoryId(1L);
        receipt.setPurchaseDate(java.time.LocalDate.of(2026, 12, 11));
        receipt.setStoreName("テストスーパー");
        receipt.setTotalAmount(1200);
        receipt.setMemo("テスト");

        when(receiptRepository.findByUserId(userId))
                .thenReturn(List.of(receipt));

        when(receiptItemRepository.findByReceiptId(10L))
                .thenReturn(List.of());

        List<ReceiptResponse> result = receiptService.getAllReceipts(userId);

        assertEquals(10L, result.get(0).getId());
        assertEquals("テストスーパー", result.get(0).getStoreName());
        assertEquals(1200, result.get(0).getTotalAmount());
        assertEquals("テスト", result.get(0).getMemo());
        assertEquals(0, result.get(0).getItems().size());

        verify(receiptRepository).findByUserId(userId);
        verify(receiptItemRepository).findByReceiptId(10L);
    }

    @Test
    void getAllReceipts_whenReceiptHasItems_returnsReceiptResponseWithItems() {

        // Arrange：ユーザーIDとレシートを準備
        Long userId = 1L;

        Receipt receipt = new Receipt();
        ReflectionTestUtils.setField(receipt, "id", 10L);
        receipt.setUserId(userId);
        receipt.setCategoryId(1L);
        receipt.setPurchaseDate(java.time.LocalDate.of(2026, 12, 11));
        receipt.setStoreName("テストスーパー");
        receipt.setTotalAmount(1200);
        receipt.setMemo("テスト");

        // 商品明細を準備
        com.example.docker_compose_rest_spring_boot.receipt.entity.ReceiptItem item = new com.example.docker_compose_rest_spring_boot.receipt.entity.ReceiptItem();

        ReflectionTestUtils.setField(item, "id", 100L);
        item.setReceiptId(10L);
        item.setItemName("牛乳");
        item.setQuantity(2);
        item.setUnitPrice(200);

        // Repositoryの戻り値を設定
        when(receiptRepository.findByUserId(userId))
                .thenReturn(List.of(receipt));

        when(receiptItemRepository.findByReceiptId(10L))
                .thenReturn(List.of(item));

        // Act：サービスのメソッドを呼び出す
        List<ReceiptResponse> result = receiptService.getAllReceipts(userId);

        // Assert：レシート情報を確認
        assertEquals(1, result.size());
        assertEquals(10L, result.get(0).getId());
        assertEquals("テストスーパー", result.get(0).getStoreName());

        // 商品明細を確認
        assertEquals(1, result.get(0).getItems().size());

        assertEquals("牛乳", result.get(0).getItems().get(0).getItemName());
        assertEquals(2, result.get(0).getItems().get(0).getQuantity());
        assertEquals(200, result.get(0).getItems().get(0).getUnitPrice());

        // Repositoryが正しく呼ばれたことを確認
        verify(receiptRepository).findByUserId(userId);
        verify(receiptItemRepository).findByReceiptId(10L);
    }

    @Test
    void getReceiptById_whenReceiptExists_returnsReceiptResponse() {

        // Arrange：ユーザーIDとレシートを準備
        Long userId = 1L;
        Long receiptId = 10L;

        Receipt receipt = new Receipt();
        ReflectionTestUtils.setField(receipt, "id", receiptId);
        receipt.setUserId(userId);
        receipt.setCategoryId(1L);
        receipt.setPurchaseDate(java.time.LocalDate.of(2026, 12, 11));
        receipt.setStoreName("テストスーパー");
        receipt.setTotalAmount(1200);
        receipt.setMemo("テスト");

        when(receiptRepository.findReceiptByIdAndUserId(receiptId, userId))
                .thenReturn(java.util.Optional.of(receipt));

        when(receiptItemRepository.findByReceiptId(receiptId))
                .thenReturn(List.of());

        // Act
        ReceiptResponse result = receiptService.getReceiptById(receiptId, userId);

        // Assert
        assertEquals(10L, result.getId());
        assertEquals("テストスーパー", result.getStoreName());
        assertEquals(1200, result.getTotalAmount());
        assertEquals("テスト", result.getMemo());
        assertEquals(0, result.getItems().size());

        verify(receiptRepository)
                .findReceiptByIdAndUserId(receiptId, userId);

        verify(receiptItemRepository)
                .findByReceiptId(receiptId);
    }

    @Test
    void getReceiptById_whenReceiptNotFound_throws404() {

        // Arrange
        Long userId = 1L;
        Long receiptId = 999L;

        when(receiptRepository.findReceiptByIdAndUserId(receiptId, userId))
                .thenReturn(java.util.Optional.empty());

        // Act & Assert
        org.springframework.web.server.ResponseStatusException exception = org.junit.jupiter.api.Assertions
                .assertThrows(
                        org.springframework.web.server.ResponseStatusException.class,
                        () -> receiptService.getReceiptById(receiptId, userId));

        assertEquals(
                org.springframework.http.HttpStatus.NOT_FOUND,
                exception.getStatusCode());

        verify(receiptRepository)
                .findReceiptByIdAndUserId(receiptId, userId);
    }

    @Test
    void getReceiptById_whenReceiptBelongsToAnotherUser_throws404() {

        // Arrange
        Long receiptId = 10L;
        Long requestUserId = 1L;
        Long ownerUserId = 2L;

        Receipt receipt = new Receipt();
        ReflectionTestUtils.setField(receipt, "id", receiptId);
        receipt.setUserId(ownerUserId);

        // 指定されたユーザーIDでは見つからない
        when(receiptRepository.findReceiptByIdAndUserId(
                receiptId, requestUserId))
                .thenReturn(java.util.Optional.empty());

        // Act & Assert
        org.springframework.web.server.ResponseStatusException exception = org.junit.jupiter.api.Assertions
                .assertThrows(
                        org.springframework.web.server.ResponseStatusException.class,
                        () -> receiptService.getReceiptById(
                                receiptId, requestUserId));

        assertEquals(
                org.springframework.http.HttpStatus.NOT_FOUND,
                exception.getStatusCode());

        verify(receiptRepository)
                .findReceiptByIdAndUserId(receiptId, requestUserId);
    }

    @Test
    void updateReceipt_whenReceiptExists_updatesReceiptAndItems() {

        // Arrange：更新対象のレシートを準備
        Long receiptId = 10L;
        Long userId = 1L;

        Receipt receipt = new Receipt();
        ReflectionTestUtils.setField(receipt, "id", receiptId);
        receipt.setUserId(userId);
        receipt.setCategoryId(1L);
        receipt.setPurchaseDate(java.time.LocalDate.of(2026, 12, 11));
        receipt.setStoreName("旧店舗");
        receipt.setTotalAmount(1000);
        receipt.setMemo("旧メモ");

        // 既存の商品明細
        com.example.docker_compose_rest_spring_boot.receipt.entity.ReceiptItem oldItem = new com.example.docker_compose_rest_spring_boot.receipt.entity.ReceiptItem();

        ReflectionTestUtils.setField(oldItem, "id", 100L);
        oldItem.setReceiptId(receiptId);
        oldItem.setItemName("旧商品");
        oldItem.setQuantity(1);
        oldItem.setUnitPrice(1000);

        // 更新用リクエスト
        com.example.docker_compose_rest_spring_boot.receipt.dto.ReceiptRequest request = new com.example.docker_compose_rest_spring_boot.receipt.dto.ReceiptRequest();

        request.setCategoryId(2L);
        request.setPurchaseDate(java.time.LocalDate.of(2026, 12, 12));
        request.setStoreName("新店舗");
        request.setTotalAmount(1200);
        request.setMemo("新メモ");

        // 新しい商品明細
        com.example.docker_compose_rest_spring_boot.receipt.dto.ReceiptItemRequest newItemRequest = new com.example.docker_compose_rest_spring_boot.receipt.dto.ReceiptItemRequest();

        newItemRequest.setItemName("牛乳");
        newItemRequest.setQuantity(2);
        newItemRequest.setUnitPrice(600);

        request.setItems(List.of(newItemRequest));

        // 更新後にRepositoryから返される新しい商品明細
        com.example.docker_compose_rest_spring_boot.receipt.entity.ReceiptItem newItem = new com.example.docker_compose_rest_spring_boot.receipt.entity.ReceiptItem();

        ReflectionTestUtils.setField(newItem, "id", 101L);
        newItem.setReceiptId(receiptId);
        newItem.setItemName("牛乳");
        newItem.setQuantity(2);
        newItem.setUnitPrice(600);

        when(receiptRepository.findReceiptByIdAndUserId(receiptId, userId))
                .thenReturn(java.util.Optional.of(receipt));

        when(receiptItemRepository.findByReceiptId(receiptId))
                .thenReturn(List.of(oldItem))
                .thenReturn(List.of(newItem));

        // Act
        ReceiptResponse result = receiptService.updateReceipt(receiptId, userId, request);

        // Assert：レシート本体の更新を確認
        assertEquals("新店舗", result.getStoreName());
        assertEquals(1200, result.getTotalAmount());
        assertEquals("新メモ", result.getMemo());
        assertEquals(2L, result.getCategoryId());

        // 商品明細の更新を確認
        assertEquals(1, result.getItems().size());
        assertEquals("牛乳", result.getItems().get(0).getItemName());
        assertEquals(2, result.getItems().get(0).getQuantity());
        assertEquals(600, result.getItems().get(0).getUnitPrice());

        // Repositoryの呼び出しを確認
        verify(receiptRepository)
                .findReceiptByIdAndUserId(receiptId, userId);

        verify(receiptRepository).save(receipt);

        verify(receiptItemRepository, times(2))
                .findByReceiptId(receiptId);

        verify(receiptItemRepository).deleteAll(List.of(oldItem));

        verify(receiptItemRepository).save(
                org.mockito.ArgumentMatchers.any(
                        com.example.docker_compose_rest_spring_boot.receipt.entity.ReceiptItem.class));
    }

    @Test
    void updateReceipt_whenReceiptNotFound_throws404() {
        Long receiptId = 999L;
        Long userId = 1L;

        ReceiptRequest request = new ReceiptRequest();

        when(receiptRepository.findReceiptByIdAndUserId(receiptId, userId))
                .thenReturn(Optional.empty());

        ResponseStatusException exception = assertThrows(
                ResponseStatusException.class,
                () -> receiptService.updateReceipt(receiptId, userId, request));

        assertEquals(HttpStatus.NOT_FOUND, exception.getStatusCode());

        verify(receiptRepository)
                .findReceiptByIdAndUserId(receiptId, userId);
    }

    @Test
    void updateReceipt_whenReceiptBelongsToAnotherUser_throws404() {
        Long receiptId = 10L;
        Long requestUserId = 1L;

        ReceiptRequest request = new ReceiptRequest();

        // 指定したユーザーのレシートとして見つからない
        when(receiptRepository.findReceiptByIdAndUserId(receiptId, requestUserId))
                .thenReturn(java.util.Optional.empty());

        // 404 Not Found が発生することを確認
        org.springframework.web.server.ResponseStatusException exception = org.junit.jupiter.api.Assertions
                .assertThrows(
                        org.springframework.web.server.ResponseStatusException.class,
                        () -> receiptService.updateReceipt(receiptId, requestUserId, request));

        assertEquals(
                org.springframework.http.HttpStatus.NOT_FOUND,
                exception.getStatusCode());

        // レシートの検索が行われること
        verify(receiptRepository)
                .findReceiptByIdAndUserId(receiptId, requestUserId);

        // 更新処理が行われないこと
        verify(receiptRepository, org.mockito.Mockito.never())
                .save(org.mockito.ArgumentMatchers.any(Receipt.class));

        verify(receiptItemRepository, org.mockito.Mockito.never())
                .findByReceiptId(receiptId);
    }

    @Test
    void deleteReceipt_whenReceiptExists_deletesItemsThenReceipt() {
        Long receiptId = 10L;
        Long userId = 1L;

        Receipt receipt = new Receipt();
        org.springframework.test.util.ReflectionTestUtils
                .setField(receipt, "id", receiptId);
        receipt.setUserId(userId);

        ReceiptItem item = new ReceiptItem();
        org.springframework.test.util.ReflectionTestUtils
                .setField(item, "id", 100L);
        item.setReceiptId(receiptId);
        item.setItemName("牛乳");
        item.setQuantity(2);
        item.setUnitPrice(200);

        when(receiptRepository.findReceiptByIdAndUserId(receiptId, userId))
                .thenReturn(java.util.Optional.of(receipt));

        when(receiptItemRepository.findByReceiptId(receiptId))
                .thenReturn(java.util.List.of(item));

        // テスト対象の実行
        receiptService.deleteReceipt(receiptId, userId);

        // レシートと明細の取得を確認
        verify(receiptRepository)
                .findReceiptByIdAndUserId(receiptId, userId);
        verify(receiptItemRepository)
                .findByReceiptId(receiptId);

        // 明細を削除したことを確認
        verify(receiptItemRepository)
                .deleteAll(java.util.List.of(item));

        // レシート本体を削除したことを確認
        verify(receiptRepository).delete(receipt);

        // 削除順序を確認（明細 → レシート本体）
        org.mockito.InOrder inOrder = org.mockito.Mockito.inOrder(
                receiptItemRepository,
                receiptRepository);

        inOrder.verify(receiptItemRepository)
                .deleteAll(java.util.List.of(item));

        inOrder.verify(receiptRepository)
                .delete(receipt);
    }

    @Test
    void deleteReceipt_whenReceiptNotFound_throws404() {
        Long receiptId = 999L;
        Long userId = 1L;

        when(receiptRepository.findReceiptByIdAndUserId(receiptId, userId))
                .thenReturn(java.util.Optional.empty());

        org.springframework.web.server.ResponseStatusException exception = org.junit.jupiter.api.Assertions
                .assertThrows(
                        org.springframework.web.server.ResponseStatusException.class,
                        () -> receiptService.deleteReceipt(receiptId, userId));

        assertEquals(
                org.springframework.http.HttpStatus.NOT_FOUND,
                exception.getStatusCode());

        verify(receiptRepository)
                .findReceiptByIdAndUserId(receiptId, userId);

        verify(receiptItemRepository, org.mockito.Mockito.never())
                .findByReceiptId(receiptId);

        verify(receiptRepository, org.mockito.Mockito.never())
                .delete(org.mockito.ArgumentMatchers.any(Receipt.class));
    }

    @Test
    void createReceipt成功_レシートと複数の商品明細が保存される() {
        // Arrange
        Long userId = 1L;
        Long receiptId = 10L;

        com.example.docker_compose_rest_spring_boot.receipt.dto.ReceiptRequest request = new com.example.docker_compose_rest_spring_boot.receipt.dto.ReceiptRequest();

        request.setCategoryId(2L);
        request.setPurchaseDate(java.time.LocalDate.of(2025, 1, 15));
        request.setStoreName("テストスーパー");
        request.setTotalAmount(1500);
        request.setMemo("テストメモ");

        com.example.docker_compose_rest_spring_boot.receipt.dto.ReceiptItemRequest item1 = new com.example.docker_compose_rest_spring_boot.receipt.dto.ReceiptItemRequest();
        item1.setItemName("りんご");
        item1.setQuantity(2);
        item1.setUnitPrice(300);

        com.example.docker_compose_rest_spring_boot.receipt.dto.ReceiptItemRequest item2 = new com.example.docker_compose_rest_spring_boot.receipt.dto.ReceiptItemRequest();
        item2.setItemName("牛乳");
        item2.setQuantity(1);
        item2.setUnitPrice(900);

        request.setItems(List.of(item1, item2));

        Receipt savedReceipt = new Receipt();
        org.springframework.test.util.ReflectionTestUtils.setField(
                savedReceipt, "id", receiptId);

        when(receiptRepository.save(any(Receipt.class)))
                .thenReturn(savedReceipt);

        // Act
        Receipt result = receiptService.createReceipt(userId, request);

        // Assert: レシート本体
        assertEquals(receiptId, result.getId());

        org.mockito.ArgumentCaptor<Receipt> receiptCaptor = org.mockito.ArgumentCaptor.forClass(Receipt.class);

        verify(receiptRepository).save(receiptCaptor.capture());

        Receipt capturedReceipt = receiptCaptor.getValue();

        assertEquals(userId, capturedReceipt.getUserId());
        assertEquals(2L, capturedReceipt.getCategoryId());
        assertEquals(java.time.LocalDate.of(2025, 1, 15),
                capturedReceipt.getPurchaseDate());
        assertEquals("テストスーパー", capturedReceipt.getStoreName());
        assertEquals(1500, capturedReceipt.getTotalAmount());
        assertEquals("テストメモ", capturedReceipt.getMemo());

        // Assert: 商品明細
        org.mockito.ArgumentCaptor<com.example.docker_compose_rest_spring_boot.receipt.entity.ReceiptItem> itemCaptor = org.mockito.ArgumentCaptor
                .forClass(
                        com.example.docker_compose_rest_spring_boot.receipt.entity.ReceiptItem.class);

        verify(receiptItemRepository, times(2)).save(itemCaptor.capture());

        List<com.example.docker_compose_rest_spring_boot.receipt.entity.ReceiptItem> savedItems = itemCaptor
                .getAllValues();

        assertEquals(receiptId, savedItems.get(0).getReceiptId());
        assertEquals("りんご", savedItems.get(0).getItemName());
        assertEquals(2, savedItems.get(0).getQuantity());
        assertEquals(300, savedItems.get(0).getUnitPrice());

        assertEquals(receiptId, savedItems.get(1).getReceiptId());
        assertEquals("牛乳", savedItems.get(1).getItemName());
        assertEquals(1, savedItems.get(1).getQuantity());
        assertEquals(900, savedItems.get(1).getUnitPrice());
    }

    @Test
    void createReceiptWithoutItems() {
        // Arrange
        Long userId = 1L;

        ReceiptRequest request = new ReceiptRequest();
        request.setUserId(userId);
        request.setCategoryId(1L);
        request.setPurchaseDate(LocalDate.of(2026, 12, 11));
        request.setStoreName("テスト店舗");
        request.setTotalAmount(1000);
        request.setMemo("明細なし");
        request.setItems(null);

        Receipt savedReceipt = new Receipt();
        ReflectionTestUtils.setField(savedReceipt, "id", 1L);

        when(receiptRepository.save(any(Receipt.class)))
                .thenReturn(savedReceipt);

        // Act
        Receipt result = receiptService.createReceipt(userId, request);

        // Assert
        assertNotNull(result);
        assertEquals(1L, result.getId());

        verify(receiptRepository, times(1))
                .save(any(Receipt.class));

        verify(receiptItemRepository, never())
                .save(any(ReceiptItem.class));
    }

}