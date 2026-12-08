package com.example.docker_compose_rest_spring_boot.receipt.dto;

public class ReceiptItemResponse {

    private Long id;
    private String itemName;
    private Integer quantity;
    private Integer unitPrice;

    public ReceiptItemResponse(Long id, String itemName,
            Integer quantity, Integer unitPrice) {
        this.id = id;
        this.itemName = itemName;
        this.quantity = quantity;
        this.unitPrice = unitPrice;
    }

    public Long getId() {
        return id;
    }

    public String getItemName() {
        return itemName;
    }

    public Integer getQuantity() {
        return quantity;
    }

    public Integer getUnitPrice() {
        return unitPrice;
    }

    public Integer getSubtotal() {
        return quantity * unitPrice;
    }
}