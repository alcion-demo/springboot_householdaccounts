package com.example.docker_compose_rest_spring_boot.receipt.dto;

import java.time.LocalDate;
import java.util.List;

public class ReceiptResponse {

    private Long id;
    private Long userId;
    private Long categoryId;
    private LocalDate purchaseDate;
    private String storeName;
    private Integer totalAmount;
    private String memo;
    private List<ReceiptItemResponse> items;

    public ReceiptResponse(
            Long id,
            Long userId,
            Long categoryId,
            LocalDate purchaseDate,
            String storeName,
            Integer totalAmount,
            String memo,
            List<ReceiptItemResponse> items) {

        this.id = id;
        this.userId = userId;
        this.categoryId = categoryId;
        this.purchaseDate = purchaseDate;
        this.storeName = storeName;
        this.totalAmount = totalAmount;
        this.memo = memo;
        this.items = items;
    }

    public Long getId() {
        return id;
    }

    public Long getUserId() {
        return userId;
    }

    public Long getCategoryId() {
        return categoryId;
    }

    public LocalDate getPurchaseDate() {
        return purchaseDate;
    }

    public String getStoreName() {
        return storeName;
    }

    public Integer getTotalAmount() {
        return totalAmount;
    }

    public String getMemo() {
        return memo;
    }

    public List<ReceiptItemResponse> getItems() {
        return items;
    }
}