
package com.example.docker_compose_rest_spring_boot.receipt.controller;

import com.example.docker_compose_rest_spring_boot.receipt.dto.ReceiptResponse;
import com.example.docker_compose_rest_spring_boot.receipt.service.ReceiptService;
import com.example.docker_compose_rest_spring_boot.user.entity.CustomUserDetails;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import java.util.List;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.*;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.user;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import com.example.docker_compose_rest_spring_boot.receipt.dto.ReceiptResponse;
import com.example.docker_compose_rest_spring_boot.receipt.dto.ReceiptRequest;
import com.example.docker_compose_rest_spring_boot.receipt.entity.Receipt;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import org.springframework.http.MediaType;
import org.springframework.test.util.ReflectionTestUtils;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.csrf;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;

@WebMvcTest(ReceiptController.class)
class ReceiptControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private ReceiptService receiptService;

    @Test
    void getAllReceipts_returnsEmptyList() throws Exception {

        CustomUserDetails userDetails = mock(CustomUserDetails.class);

        when(userDetails.getId()).thenReturn(2L);

        when(receiptService.getAllReceipts(2L))
                .thenReturn(List.of());

        mockMvc.perform(get("/api/receipts")
                .with(user(userDetails)))
                .andExpect(status().isOk())
                .andExpect(content().json("[]"));

        verify(receiptService).getAllReceipts(2L);
    }

    @Test
    void getReceiptById_returnsReceipt() throws Exception {

        CustomUserDetails userDetails = mock(CustomUserDetails.class);

        when(userDetails.getId()).thenReturn(2L);

        ReceiptResponse response = new ReceiptResponse(
                1L,
                2L,
                1L,
                java.time.LocalDate.of(2026, 12, 10),
                "テストスーパー",
                1200,
                "CRUDテスト",
                List.of());

        when(receiptService.getReceiptById(1L, 2L))
                .thenReturn(response);

        mockMvc.perform(get("/api/receipts/1")
                .with(user(userDetails)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(1))
                .andExpect(jsonPath("$.storeName").value("テストスーパー"))
                .andExpect(jsonPath("$.totalAmount").value(1200));

        verify(receiptService).getReceiptById(1L, 2L);
    }

    @Test
    void createReceipt_returnsCreated() throws Exception {

        CustomUserDetails userDetails = mock(CustomUserDetails.class);

        when(userDetails.getId()).thenReturn(2L);

        Receipt receipt = new Receipt();
        ReflectionTestUtils.setField(receipt, "id", 1L);
        receipt.setUserId(2L);
        receipt.setCategoryId(1L);
        receipt.setPurchaseDate(
                java.time.LocalDate.of(2026, 12, 10));
        receipt.setStoreName("テストスーパー");
        receipt.setTotalAmount(1200);
        receipt.setMemo("CRUDテスト");

        when(receiptService.createReceipt(
                eq(2L),
                any(ReceiptRequest.class)))
                .thenReturn(receipt);

        mockMvc.perform(post("/api/receipts")
                .with(user(userDetails))
                .with(csrf())
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                        {
                            "categoryId": 1,
                            "purchaseDate": "2026-12-10",
                            "storeName": "テストスーパー",
                            "totalAmount": 1200,
                            "memo": "CRUDテスト",
                            "items": []
                        }
                        """))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").value(1))
                .andExpect(jsonPath("$.storeName").value("テストスーパー"))
                .andExpect(jsonPath("$.totalAmount").value(1200));

        verify(receiptService).createReceipt(
                eq(2L),
                any(ReceiptRequest.class));
    }

    @Test
    void updateReceipt_returnsUpdated() throws Exception {

        CustomUserDetails userDetails = mock(CustomUserDetails.class);

        when(userDetails.getId()).thenReturn(2L);

        ReceiptResponse response = new ReceiptResponse(
                1L,
                2L,
                2L,
                java.time.LocalDate.of(2026, 12, 11),
                "更新テスト店",
                1500,
                "更新APIテスト",
                List.of());

        when(receiptService.updateReceipt(
                eq(1L),
                eq(2L),
                any(ReceiptRequest.class)))
                .thenReturn(response);

        mockMvc.perform(put("/api/receipts/1")
                .with(user(userDetails))
                .with(csrf())
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                        {
                            "categoryId": 2,
                            "purchaseDate": "2026-12-11",
                            "storeName": "更新テスト店",
                            "totalAmount": 1500,
                            "memo": "更新APIテスト",
                            "items": []
                        }
                        """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(1))
                .andExpect(jsonPath("$.categoryId").value(2))
                .andExpect(jsonPath("$.storeName").value("更新テスト店"))
                .andExpect(jsonPath("$.totalAmount").value(1500))
                .andExpect(jsonPath("$.memo").value("更新APIテスト"));

        verify(receiptService).updateReceipt(
                eq(1L),
                eq(2L),
                any(ReceiptRequest.class));
    }

    @Test
    void deleteReceipt_returnsNoContent() throws Exception {
        CustomUserDetails userDetails = mock(CustomUserDetails.class);
        when(userDetails.getId()).thenReturn(2L);

        mockMvc.perform(delete("/api/receipts/1")
                .with(user(userDetails))
                .with(csrf()))
                .andExpect(status().isNoContent());

        verify(receiptService).deleteReceipt(1L, 2L);
    }
}
