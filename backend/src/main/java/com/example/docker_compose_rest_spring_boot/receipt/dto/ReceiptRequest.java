package com.example.docker_compose_rest_spring_boot.receipt.dto;

import java.time.LocalDate;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import com.example.docker_compose_rest_spring_boot.receipt.entity.Receipt;
import com.example.docker_compose_rest_spring_boot.receipt.entity.ReceiptItem;

public class ReceiptRequest {

    private Long userId;
    private Long categoryId;
    private LocalDate purchaseDate;
    private String storeName;
    private Integer totalAmount;
    private String memo;
    private List<ReceiptItemRequest> items;

    public ReceiptRequest() {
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

    public List<ReceiptItemRequest> getItems() {
        return items;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public void setCategoryId(Long categoryId) {
        this.categoryId = categoryId;
    }

    public void setPurchaseDate(LocalDate purchaseDate) {
        this.purchaseDate = purchaseDate;
    }

    public void setStoreName(String storeName) {
        this.storeName = storeName;
    }

    public void setTotalAmount(Integer totalAmount) {
        this.totalAmount = totalAmount;
    }

    public void setMemo(String memo) {
        this.memo = memo;
    }

    public void setItems(List<ReceiptItemRequest> items) {
        this.items = items;
    }

}